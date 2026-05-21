function required(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getServerEnv() {
  return {
    businessEmail: required("BUSINESS_EMAIL"),
    emailFrom: required("EMAIL_FROM"),
    brandName: required("BRAND_NAME"),
    googleSheetId: required("GOOGLE_SHEET_ID"),
    googleSheetTabName: required("GOOGLE_SHEET_TAB_NAME"),
    googleServiceAccountEmail: required("GOOGLE_SERVICE_ACCOUNT_EMAIL"),
    googlePrivateKey: required("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n"),
    smtpHost: required("SMTP_HOST"),
    smtpPort: Number(required("SMTP_PORT")),
    smtpUser: required("SMTP_USER"),
    smtpPass: required("SMTP_PASS")
  };
}
