import { Line } from '../context/Store'
import { products } from '../data/products'
// SAMPLE coupon list for display only. Real coupons must be validated server-side (Phase 4).
export const SAMPLE_COUPONS: Record<string, number> = { MONA10: 10 }
export const FREE_SHIPPING_ABOVE = 5000, SHIPPING_FEE = 199
export function totals(cart: Line[], coupon: string) {
  const subtotal = cart.reduce((a, l) => a + (products.find(p => p.id === l.id)?.price ?? 0) * l.qty, 0)
  const pct = SAMPLE_COUPONS[coupon.toUpperCase()] ?? 0
  const discount = Math.round(subtotal * pct / 100)
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE
  return { subtotal, discount, shipping, total: subtotal - discount + shipping, pct }
}
