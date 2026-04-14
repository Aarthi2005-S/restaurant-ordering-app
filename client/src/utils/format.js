export function formatRupee(amount) {
  const n = Number(amount);
  if (Number.isNaN(n)) return "₹0";
  return `₹${n.toLocaleString("en-IN")}`;
}
