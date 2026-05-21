export function formatCurrency(amount: number) {
  return `Rs. ${amount.toLocaleString("en-NP")}`;
}
