import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, X } from 'lucide-react'
import { lineKey, useStore } from '../context/Store'
import { inr, products } from '../data/products'
import { FREE_SHIPPING_ABOVE, SAMPLE_COUPONS, totals } from '../utils/pricing'
import Summary from '../components/Summary'
export default function Cart() {
  const { cart, setQty, remove, coupon, setCoupon } = useStore(), [code, setCode] = useState(coupon), [msg, setMsg] = useState('')
  const t = totals(cart, coupon)
  const apply = () => { if (!code.trim()) { setCoupon(''); return setMsg('Coupon removed.') } if (SAMPLE_COUPONS[code.toUpperCase()]) { setCoupon(code.toUpperCase()); setMsg('Coupon applied.') } else { setCoupon(''); setMsg('That code is not valid.') } }
  if (!cart.length) return <section className="py-32 text-center px-5"><h1 className="font-display text-6xl">Your bag is empty</h1><p className="mt-4 text-sm opacity-70">Add a piece to begin.</p><Link to="/shop" className="inline-block mt-8 bg-onyx text-ivory px-8 py-4 text-sm">Shop the collection</Link></section>
  const need = FREE_SHIPPING_ABOVE - (t.subtotal - t.discount)
  return <section className="max-w-6xl mx-auto px-5 py-16 grid lg:grid-cols-[1fr_380px] gap-12">
    <div><h1 className="font-display text-6xl mb-2">Shopping bag</h1><p className="text-sm opacity-70 mb-8">{need > 0 ? `Add ${inr(need)} more for free shipping.` : 'You have free shipping.'}</p>
      <div className="h-1 bg-nude mb-8"><motion.div className="h-1 bg-gold" animate={{ width: `${Math.min(100, (t.subtotal - t.discount) / FREE_SHIPPING_ABOVE * 100)}%` }} /></div>
      <ul><AnimatePresence>{cart.map(l => { const p = products.find(x => x.id === l.id); if (!p) return null; const k = lineKey(l)
        return <motion.li key={k} layout exit={{ opacity: 0, x: -40 }} className="flex gap-4 py-5 border-t border-nude">
          <Link to={`/product/${p.slug}`} className="w-24 aspect-[3/4] relative shrink-0" style={{ background: `linear-gradient(160deg,${p.tone},#171514 140%)` }}><img src={p.image} alt={p.name} onError={e => (e.currentTarget.style.display = 'none')} className="absolute inset-0 w-full h-full object-cover" /></Link>
          <div className="flex-1"><div className="flex justify-between"><h2 className="font-display text-2xl">{p.name}</h2><button onClick={() => remove(k)} aria-label={`Remove ${p.name}`}><X size={18} /></button></div>
            <p className="text-xs opacity-70 flex items-center gap-2 mt-1">Size {l.size}<span className="w-3 h-3 rounded-full border border-nude" style={{ background: l.colour }} /></p>
            <div className="flex justify-between items-center mt-4"><div className="flex items-center border border-nude"><button aria-label="Decrease quantity" className="w-9 h-9 grid place-items-center" onClick={() => setQty(k, l.qty - 1)}><Minus size={13} /></button><span className="w-8 text-center">{l.qty}</span><button aria-label="Increase quantity" className="w-9 h-9 grid place-items-center" onClick={() => setQty(k, l.qty + 1)}><Plus size={13} /></button></div><span>{inr(p.price * l.qty)}</span></div></div></motion.li> })}</AnimatePresence></ul></div>
    <aside className="bg-nude/40 p-6 h-fit lg:sticky lg:top-24"><div className="flex"><label htmlFor="cp" className="sr-only">Coupon code</label><input id="cp" value={code} onChange={e => setCode(e.target.value)} placeholder="Coupon code" className="flex-1 px-3 py-2 text-sm bg-ivory" /><button onClick={apply} className="px-4 text-sm bg-onyx text-ivory">Apply</button></div>
      <p className="text-xs mt-2 min-h-4" role="status">{msg}</p><p className="text-[11px] opacity-50 mb-4">Sample coupon for demo: MONA10. Real coupons are validated on the server in Phase 4.</p>
      <Summary t={t} /><Link to="/checkout" className="block text-center mt-6 bg-onyx text-ivory py-4 text-sm">Proceed to checkout</Link></aside></section>
}
