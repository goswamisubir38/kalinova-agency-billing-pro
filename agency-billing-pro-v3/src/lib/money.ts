export function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
export function formatMoney(value: number | string, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(value));
}
export function calculateInvoice(items: Array<{quantity:number; rate:number; discountPct?:number; taxRate?:number}>, invoiceDiscount = 0, taxMode = "INTRA_STATE") {
  const subtotal = roundMoney(items.reduce((sum, item) => sum + item.quantity * item.rate * (1 - (item.discountPct || 0) / 100), 0));
  const taxTotal = taxMode === "NO_TAX" ? 0 : roundMoney(items.reduce((sum, item) => {
    const taxable = item.quantity * item.rate * (1 - (item.discountPct || 0) / 100);
    return sum + taxable * (item.taxRate || 0) / 100;
  }, 0));
  const discount = roundMoney(Math.min(Math.max(invoiceDiscount, 0), subtotal));
  return { subtotal, discount, taxTotal, total: roundMoney(subtotal - discount + taxTotal) };
}
