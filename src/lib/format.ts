/** ₹110 — Indian rupee formatting, no decimals. */
export const formatPrice = (rupees: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(rupees);
