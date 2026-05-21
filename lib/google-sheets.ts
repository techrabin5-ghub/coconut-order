import { google, sheets_v4 } from "googleapis";
import type { OrderRecord } from "@/lib/order";
import { getServerEnv } from "@/lib/env";

export const sheetColumns = [
  "Order ID",
  "Date & Time",
  "Customer Name",
  "Phone Number",
  "Email Address",
  "Exact Location",
  "Product Name",
  "Quantity",
  "Price Per Piece",
  "Total Price",
  "Payment Method",
  "Order Status",
  "Notes"
];

function orderToRow(order: OrderRecord) {
  return [
    order.orderId,
    order.dateTime,
    order.customerName,
    order.phoneNumber,
    order.email,
    order.exactLocation,
    order.productName,
    order.quantity,
    order.pricePerPiece,
    order.totalPrice,
    order.paymentMethod,
    order.orderStatus,
    order.notes
  ];
}

type ResolvedSheet = {
  range: string;
  sheetId: number;
  title: string;
  hasBandedRange: boolean;
};

async function resolveSheet(
  sheets: sheets_v4.Sheets,
  spreadsheetId: string,
  preferredTabName: string
): Promise<ResolvedSheet> {
  const metadata = await sheets.spreadsheets.get({ spreadsheetId });
  const availableSheets =
    metadata.data.sheets?.filter(
      (sheet): sheet is NonNullable<typeof metadata.data.sheets>[number] =>
        Boolean(sheet.properties?.title) && typeof sheet.properties?.sheetId === "number"
    ) ?? [];

  const matchedSheet =
    availableSheets.find((sheet) => sheet.properties?.title === preferredTabName) ?? availableSheets[0];

  if (!matchedSheet?.properties?.title || matchedSheet.properties.sheetId === undefined) {
    throw new Error("No sheet tabs were found in the target spreadsheet.");
  }

  const title = matchedSheet.properties.title;
  const sheetId = matchedSheet.properties.sheetId;
  if (sheetId === null || sheetId === undefined) {
    throw new Error("The target sheet is missing a sheet ID.");
  }
  const safeTabName = `'${title.replace(/'/g, "''")}'`;

  return {
    range: `${safeTabName}!A:M`,
    sheetId,
    title,
    hasBandedRange: (matchedSheet.bandedRanges?.length ?? 0) > 0
  };
}

async function ensureProfessionalSheetLayout(
  sheets: sheets_v4.Sheets,
  spreadsheetId: string,
  sheet: ResolvedSheet
) {
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `'${sheet.title.replace(/'/g, "''")}'!A1:M1`,
    valueInputOption: "RAW",
    requestBody: {
      values: [sheetColumns]
    }
  });

  const requests: sheets_v4.Schema$Request[] = [
    {
      updateSheetProperties: {
        properties: {
          sheetId: sheet.sheetId,
          gridProperties: {
            frozenRowCount: 1
          }
        },
        fields: "gridProperties.frozenRowCount"
      }
    },
    {
      updateDimensionProperties: {
        range: {
          sheetId: sheet.sheetId,
          dimension: "ROWS",
          startIndex: 0,
          endIndex: 1
        },
        properties: {
          pixelSize: 38
        },
        fields: "pixelSize"
      }
    },
    ...[
      150, 170, 180, 150, 220, 280, 190, 110, 130, 130, 150, 150, 170
    ].map((pixelSize, index) => ({
      updateDimensionProperties: {
        range: {
          sheetId: sheet.sheetId,
          dimension: "COLUMNS",
          startIndex: index,
          endIndex: index + 1
        },
        properties: { pixelSize },
        fields: "pixelSize"
      }
    })),
    {
      repeatCell: {
        range: {
          sheetId: sheet.sheetId,
          startRowIndex: 0,
          endRowIndex: 1,
          startColumnIndex: 0,
          endColumnIndex: sheetColumns.length
        },
        cell: {
          userEnteredFormat: {
            backgroundColor: {
              red: 0.06,
              green: 0.49,
              blue: 0.28
            },
            horizontalAlignment: "CENTER",
            textFormat: {
              bold: true,
              foregroundColor: {
                red: 1,
                green: 1,
                blue: 1
              },
              fontSize: 10
            }
          }
        },
        fields:
          "userEnteredFormat(backgroundColor,textFormat,horizontalAlignment)"
      }
    },
    {
      repeatCell: {
        range: {
          sheetId: sheet.sheetId,
          startRowIndex: 1,
          startColumnIndex: 0,
          endColumnIndex: sheetColumns.length
        },
        cell: {
          userEnteredFormat: {
            verticalAlignment: "MIDDLE",
            textFormat: {
              fontSize: 10,
              foregroundColor: {
                red: 0.08,
                green: 0.19,
                blue: 0.13
              }
            }
          }
        },
        fields: "userEnteredFormat(verticalAlignment,textFormat)"
      }
    },
    {
      repeatCell: {
        range: {
          sheetId: sheet.sheetId,
          startRowIndex: 1,
          startColumnIndex: 7,
          endColumnIndex: 10
        },
        cell: {
          userEnteredFormat: {
            horizontalAlignment: "CENTER",
            numberFormat: {
              type: "NUMBER",
              pattern: "#,##0"
            }
          }
        },
        fields: "userEnteredFormat(horizontalAlignment,numberFormat)"
      }
    },
    {
      setBasicFilter: {
        filter: {
          range: {
            sheetId: sheet.sheetId,
            startRowIndex: 0,
            startColumnIndex: 0,
            endColumnIndex: sheetColumns.length
          }
        }
      }
    }
  ];

  if (!sheet.hasBandedRange) {
    requests.push({
      addBanding: {
        bandedRange: {
          range: {
            sheetId: sheet.sheetId,
            startRowIndex: 0,
            startColumnIndex: 0,
            endColumnIndex: sheetColumns.length
          },
          rowProperties: {
            headerColor: {
              red: 0.06,
              green: 0.49,
              blue: 0.28
            },
            firstBandColor: {
              red: 0.97,
              green: 0.995,
              blue: 0.975
            },
            secondBandColor: {
              red: 0.92,
              green: 0.98,
              blue: 0.94
            }
          }
        }
      }
    });
  }

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests
    }
  });
}

export async function appendOrderToSheet(order: OrderRecord) {
  const env = getServerEnv();
  const auth = new google.auth.JWT({
    email: env.googleServiceAccountEmail,
    key: env.googlePrivateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
  });

  const sheets = google.sheets({ version: "v4", auth });
  const sheet = await resolveSheet(sheets, env.googleSheetId, env.googleSheetTabName);

  await ensureProfessionalSheetLayout(sheets, env.googleSheetId, sheet);

  await sheets.spreadsheets.values.append({
    spreadsheetId: env.googleSheetId,
    range: sheet.range,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [orderToRow(order)]
    }
  });
}
