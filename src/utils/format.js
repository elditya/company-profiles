/**
 * Format angka ke format Rupiah
 * @param {number} n
 * @param {boolean} short - jika true, tampilkan M/Jt
 */
export function fmt(n, short = false) {
  if (short) {
    if (n >= 1_000_000_000) return 'Rp ' + (n / 1_000_000_000).toFixed(1) + ' M'
    if (n >= 1_000_000)     return 'Rp ' + (n / 1_000_000).toFixed(0) + ' Jt'
  }
  return 'Rp ' + n.toLocaleString('id-ID')
}

/**
 * Truncate text
 */
export function truncate(str, max = 80) {
  return str.length > max ? str.slice(0, max) + '...' : str
}
