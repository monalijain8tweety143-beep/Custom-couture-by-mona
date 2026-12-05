import { Link, useLocation } from 'react-router-dom'
import { inr } from '../data/products'
export default function Confirmation() {
  const s = useLocation().state as { orderId: string; method: string; amount: number; name: string } | null
  if (!s) return <section className="py-32 text-center"><h1 className="font-display text-5xl">No recent order</h1><Link to="/shop" className="underline mt-6 inline-block">Continue shopping</Link></section>
  return <section className="max-w-xl mx-auto px-5 py-32 text-center"><h1 className="font-display text-6xl">Thank you, {s.name.split(' ')[0]}</h1>
    <p className="mt-6 text-sm">Order {s.orderId} for {inr(s.amount)} has been received. {s.method === 'cod' ? 'Pay in cash on delivery.' : 'Your payment was verified by our server.'}</p><Link to="/shop" className="inline-block mt-8 bg-onyx text-ivory px-8 py-4 text-sm">Keep shopping</Link></section>
}
