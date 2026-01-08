// Format big numbers nicely
export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

// Format price change with + or -
export function formatChange(change: number): string {
  const sign = change >= 0 ? '+' : '';
  return sign + change.toFixed(2) + '%';
}

// Shorten wallet address
export function shortenAddress(address: string): string {
  if (address.includes('.')) return address; // ENS name
  return address.slice(0, 6) + '...' + address.slice(-4);
}

// Format currency
export function formatCurrency(num: number): string {
  return '$' + formatNumber(num);
}
