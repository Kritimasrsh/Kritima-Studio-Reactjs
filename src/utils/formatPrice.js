//Format prices in NPR
export function formatPrice(price) {
  return `NPR ${price.toLocaleString('en-NP')}`;
}