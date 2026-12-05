import { Line } from '../context/Store'
import { supabase } from './supabase'
const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const RZP_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined
export const backendConfigured = Boolean(URL_ && KEY)
export type Customer = { name: string; email: string; phone: string; address: string; city: string; state: string; pincode: string }
export type OrderResult = { orderId: string; razorpayOrderId?: string; amount: number }
async function call<T>(fn: string, body: unknown): Promise<T> {
  if (!backendConfigured) throw new Error('Backend is not configured. Add Supabase keys to .env (see README).')
  const token = (await supabase?.auth.getSession())?.data.session?.access_token ?? KEY
  const r = await fetch(`${URL_}/functions/v1/${fn}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) })
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Request failed'); return j as T
}
// Server recomputes prices from the products table; the client total is never trusted.
export const createOrder = (items: Line[], customer: Customer, method: 'razorpay' | 'cod', coupon: string) => call<OrderResult>('create-order', { items, customer, method, coupon })
export const verifyPayment = (p: { orderId: string; razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => call<{ verified: boolean }>('verify-payment', p)
export const loadRazorpay = () => new Promise<boolean>(res => { if ((window as any).Razorpay) return res(true); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = () => res(true); s.onerror = () => res(false); document.body.appendChild(s) })
