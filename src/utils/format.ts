export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "ILS",
    maximumFractionDigits: 0
  }).format(amount);
}
