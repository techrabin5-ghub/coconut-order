# COCO Fresh COD Sales Funnel

This project is a complete Cash On Delivery sales funnel built with Next.js App Router and Tailwind CSS. It includes the landing page, checkout page, thank you page, Google Sheets order storage, business email notification, and customer confirmation email.

## Recommended Tech Stack

- Next.js App Router for frontend and backend in one deployable app
- Tailwind CSS for responsive premium styling
- Google Sheets API with a service account for order storage
- Nodemailer with SMTP for order notification emails
- Zod for request validation
- Vercel for deployment

## How The Order Flow Works

1. The customer lands on `/`.
2. They choose either the single-piece or combo offer.
3. The selected product name, quantity, package label, price per piece, and total price are sent to `/checkout`.
4. The customer fills in name, phone, email, and exact location.
5. The checkout page sends a `POST` request to `/api/order`.
6. The API validates the data, creates an order ID, adds date and time, sets payment method to `Cash On Delivery`, and sets order status to `New Order`.
7. The API saves the order in Google Sheets.
8. The API sends a professional order email to your business Gmail.
9. The API sends an order received email to the customer.
10. If everything succeeds, the customer is redirected to `/thank-you`.

## How Checkout Form Submission Works

The checkout page sends JSON like this:

```json
{
  "customerName": "Customer Name",
  "phoneNumber": "9800000000",
  "email": "customer@example.com",
  "exactLocation": "Kathmandu, Nepal",
  "productName": "Fresh Natural Coconut",
  "packageLabel": "3 Pieces Combo",
  "quantity": 3,
  "pricePerPiece": 133,
  "totalPrice": 399
}
```

The API validates:

- Name is required
- Phone number is required
- Email must be valid
- Location is required
- Product name is required
- Quantity must be at least 1
- Price per piece must be valid
- Total price must be valid

## Environment Variables You Need To Add Later

Copy `.env.example` to `.env.local` and fill these values:

```env
NEXT_PUBLIC_SITE_URL=
BUSINESS_EMAIL=
EMAIL_FROM=
BRAND_NAME=

GOOGLE_SHEET_ID=
GOOGLE_SHEET_TAB_NAME=
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

EMAIL_SERVICE_API_KEY=

FRONTEND_URL=
```

## Google Spreadsheet Setup

### Create the Google Sheet tab

Use your existing spreadsheet and create or confirm this tab name:

`coconut order`

### Add these exact headers in row 1

1. `Order ID`
2. `Date & Time`
3. `Customer Name`
4. `Phone Number`
5. `Email Address`
6. `Exact Location`
7. `Product Name`
8. `Quantity`
9. `Price Per Piece`
10. `Total Price`
11. `Payment Method`
12. `Order Status`
13. `Notes`

### Add a filter

1. Select row 1
2. Open `Data`
3. Click `Create a filter`

### Add order status dropdown values

Use these options:

- `New Order`
- `Order Confirmed`
- `Order Ongoing`
- `Delivered`
- `Cancelled`

To add them:

1. Select the `Order Status` column
2. Open `Data`
3. Click `Data validation`
4. Add the values above as dropdown options

### Get the Google Sheet ID

If your URL looks like this:

`https://docs.google.com/spreadsheets/d/1ABCxyz1234567890/edit#gid=0`

Then the sheet ID is:

`1ABCxyz1234567890`

### Create Google service account credentials

1. Open [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project or use an existing one
3. Enable `Google Sheets API`
4. Create a service account
5. Create a JSON key
6. Copy `client_email` to `GOOGLE_SERVICE_ACCOUNT_EMAIL`
7. Copy `private_key` to `GOOGLE_PRIVATE_KEY`

### Share the sheet with the service account

Share your sheet with the service account email as `Editor`.

Without this step, the order submission will fail.

## Email Setup

This project uses Nodemailer with SMTP.

### Gmail SMTP example

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=yourgmail@gmail.com
SMTP_PASS=your-app-password
```

If you use Gmail:

1. Turn on 2-Step Verification
2. Create an App Password
3. Use that password in `SMTP_PASS`

## How To Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## How To Test Order Submission Successfully

1. Add all real credentials to `.env.local`
2. Confirm your Google Sheet headers and tab name match exactly
3. Confirm the Google Sheet is shared with the service account email
4. Run `npm run dev`
5. Open the landing page and click a CTA
6. Fill in the checkout form with a real email address
7. Submit the order
8. Confirm all results:
   - the order is added to Google Sheets
   - your Gmail receives the new order email
   - the customer email receives the confirmation email
   - the browser redirects to `/thank-you`

If Google Sheets works but email fails, the API returns an error so you can detect the issue during testing.

## How To Deploy On Vercel

1. Push this project to GitHub
2. Import it into [Vercel](https://vercel.com/)
3. Add all environment variables in the Vercel dashboard
4. Deploy
5. Place a test order on the live site

## Notes About Product Images

- You provided one PNG image
- The gallery currently reuses that PNG in multiple slots so the design stays complete
- You can later replace the image list in `data/product.ts` with 4 to 5 unique PNGs

## Main Files

- `app/page.tsx` for the landing page
- `app/checkout/page.tsx` for the checkout page
- `app/thank-you/page.tsx` for the thank you page
- `app/api/order/route.ts` for order submission
- `data/product.ts` for product content and pricing
- `lib/google-sheets.ts` for Google Sheets integration
- `lib/mailer.ts` for email sending
- `lib/email-templates.ts` for HTML email templates
