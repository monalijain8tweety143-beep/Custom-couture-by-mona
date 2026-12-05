import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/Store'
import { totals } from '../utils/pricing'
import { Customer, RZP_KEY, backendConfigured, createOrder, loadRazorpay, verifyPayment } from '../services/api'
import Summary from '../components/Summary'
import { Wordmark } from '../components/Brand'
const empty: Customer = { name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '' }
export default function Checkout() {
  const { cart, coupon, clear } = useStore(), go = useNavigate(), t = totals(cart, coupon)
  const [c, setC] = useState(empty), [errs, setErrs] = useState<Partial<Record<keyof Customer, string>>>({}), [method, setMethod] = useState<'razorpay' | 'cod'>('razorpay'), [busy, setBusy] = useState(false), [note, setNote] = useState('')
  const validate = () => { const e: typeof errs = {}
    if (c.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(c.email)) e.email = 'Enter a valid email address.'
    if (!/^[6-9]\d{9}$/.test(c.phone)) e.phone = 'Enter a 10-digit Indian mobile number.'
    if (c.address.trim().length < 8) e.address = 'Enter your full address.'
    if (!c.city.trim()) e.city = 'Enter your city.'
    if (!c.state.trim()) e.state = 'Enter your state.'
    if (!/^\d{6}$/.test(c.pincode)) e.pincode = 'Enter a 6-digit pincode.'
    setErrs(e); return !Object.keys(e).length }
  const place = async (ev: React.FormEvent) => { ev.preventDefault(); setNote('')
    if (!validate()) return
    if (!backendConfigured) return setNote('Orders cannot be placed yet: the backend is not connected. Add your Supabase keys to .env (see README).')
    setBusy(true)
    try { const o = await createOrder(cart, c, method, coupon)
      if (method === 'cod') { clear(); return go('/order-confirmation', { state: { orderId: o.orderId, method, amount: o.amount, name: c.name } }) }
      if (!RZP_KEY || !o.razorpayOrderId) throw new Error('Razorpay key is not configured.')
      if (!(await loadRazorpay())) throw new Error('Could not load Razorpay checkout.')
      const rz = new (window as any).Razorpay({ key: RZP_KEY, amount: o.amount * 100, currency: 'INR', name: 'Custom Couture by Mona', order_id: o.razorpayOrderId, prefill: { name: c.name, email: c.email, contact: c.phone },
        handler: async (r: any) => { try { const v = await verifyPayment({ orderId: o.orderId, ...r }); if (v.verified) { clear(); go('/order-confirmation', { state: { orderId: o.orderId, method, amount: o.amount, name: c.name } }) } } catch { setNote('Payment could not be verified. If money was deducted, contact us with your payment ID.') } setBusy(false) },
        modal: { ondismiss: () => setBusy(false) } })
      rz.open()
    } catch (e) { setNote(e instanceof Error ? e.message : 'Something went wrong.'); setBusy(false) } }
  if (!cart.length) return <section className="py-32 text-center"><h1 className="font-display text-5xl">Your bag is empty</h1><Link to="/shop" className="underline mt-6 inline-block">Continue shopping</Link></section>
  const f = (k: keyof Customer, label: string, ac: string, span = '') => <div className={span}><label htmlFor={k} className="text-xs">{label}</label><input id={k} autoComplete={ac} value={c[k]} onChange={e => setC({ ...c, [k]: e.target.value })} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? k + '-e' : undefined} className="w-full bg-transparent border-b border-nude py-2 text-sm" />{errs[k] && <p id={k + '-e'} className="text-xs text-red-800 mt-1">{errs[k]}</p>}</div>
  return <div className="min-h-screen bg-ivory"><div className="py-6 text-center border-b border-nude"><Link to="/" aria-label="Home"><Wordmark /></Link></div>
    <form onSubmit={place} noValidate className="max-w-5xl mx-auto px-5 py-12 grid lg:grid-cols-[1fr_360px] gap-12">
      <div><h1 className="font-display text-5xl mb-8">Checkout</h1><div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">{f('name', 'Full name', 'name')}{f('email', 'Email', 'email')}{f('phone', 'Mobile number', 'tel')}{f('pincode', 'Pincode', 'postal-code')}{f('address', 'Address', 'street-address', 'sm:col-span-2')}{f('city', 'City', 'address-level2')}{f('state', 'State', 'address-level1')}</div>
        <fieldset className="mt-10"><legend className="font-display text-2xl mb-3">Payment</legend>
          <label className="flex gap-3 py-2 text-sm"><input type="radio" checked={method === 'razorpay'} onChange={() => setMethod('razorpay')} />Pay online with Razorpay (UPI, cards, netbanking)</label>
          <label className="flex gap-3 py-2 text-sm"><input type="radio" checked={method === 'cod'} onChange={() => setMethod('cod')} />Cash on Delivery</label></fieldset>
        {!backendConfigured && <p className="mt-6 text-sm border border-gold p-3">Backend not connected: you can review this page, but orders and payments are disabled until Supabase and Razorpay keys are added.</p>}
        {note && <p role="alert" className="mt-4 text-sm text-red-800">{note}</p>}</div>
      <aside className="bg-nude/40 p-6 h-fit"><Summary t={t} /><button disabled={busy} className="w-full mt-6 bg-onyx text-ivory py-4 text-sm disabled:opacity-50">{busy ? 'Processing…' : method === 'cod' ? 'Place order' : 'Pay now'}</button></aside></form></div>
}
