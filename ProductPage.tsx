import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useTitle } from '../hooks/useTitle'
import { products } from '../data/products'
import { useStore } from '../context/Store'
import BuyBox from '../components/BuyBox'
import ProductCard from '../components/ProductCard'
export default function ProductPage() {
  const { id } = useParams(), p = products.find(x => x.slug === id || x.id === id), { wish, toggleWish } = useStore()
  useTitle(p ? p.name : 'Product not found')
  const [i, setI] = useState(0), [z, setZ] = useState({ on: false, x: 50, y: 50 })
  if (!p) return <section className="py-32 text-center"><h1 className="font-display text-5xl">Product not found</h1><Link to="/shop" className="underline mt-6 inline-block">Back to shop</Link></section>
  const rel = products.filter(x => x.category === p.category && x.id !== p.id).concat(products.filter(x => x.category !== p.category && x.id !== p.id)).slice(0, 4)
  return <><section className="grid md:grid-cols-2 min-h-[80vh]">
    <div className="flex gap-3 p-5 md:sticky md:top-[72px] md:self-start">
      <div className="flex flex-col gap-3">{p.images.map((s, n) => <button key={s} onClick={() => setI(n)} aria-label={`Image ${n + 1}`} aria-current={i === n} className={`w-16 aspect-[3/4] relative ${i === n ? 'ring-1 ring-onyx' : 'opacity-70'}`} style={{ background: `linear-gradient(${160 + n * 40}deg,${p.tone},#171514 140%)` }}><img src={s} alt="" onError={e => (e.currentTarget.style.display = 'none')} className="absolute inset-0 w-full h-full object-cover" /></button>)}</div>
      <div className="flex-1 aspect-[3/4] relative overflow-hidden cursor-zoom-in" style={{ background: `linear-gradient(${160 + i * 40}deg,${p.tone},#171514 140%)` }} onMouseEnter={() => setZ(v => ({ ...v, on: true }))} onMouseLeave={() => setZ(v => ({ ...v, on: false }))} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setZ({ on: true, x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 }) }}>
        <span aria-hidden className="absolute inset-0 grid place-items-center p-4 text-center font-display text-2xl text-ivory/80">{p.name}</span><img src={p.images[i]} alt={p.name} onError={e => (e.currentTarget.style.display = 'none')} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300" style={{ transform: z.on ? 'scale(2)' : 'scale(1)', transformOrigin: `${z.x}% ${z.y}%` }} /></div></div>
    <div className="p-8 md:p-16 md:pt-10"><p className="text-xs opacity-60"><Link to="/shop">Shop</Link> / {p.category}</p>
      <div className="flex items-start justify-between mt-3"><h1 className="font-display text-5xl leading-none">{p.name}</h1>
        <button onClick={() => toggleWish(p.id)} aria-pressed={wish.includes(p.id)} aria-label="Toggle wishlist"><Heart fill={wish.includes(p.id) ? '#B69A70' : 'none'} stroke={wish.includes(p.id) ? '#B69A70' : '#171514'} /></button></div>
      <p className="mt-6 text-sm max-w-md leading-relaxed">{p.desc}</p><div className="mt-8 max-w-md"><BuyBox p={p} full /></div>
      {p.sizes[0] !== 'One size' && <details className="mt-8 max-w-md border-t border-nude pt-4 text-sm"><summary className="cursor-pointer">Size guide</summary>
        <table className="mt-3 w-full text-left"><thead><tr><th>Size</th><th>Bust (in)</th><th>Waist (in)</th></tr></thead><tbody>{[['XS', 32, 25], ['S', 34, 27], ['M', 36, 29], ['L', 38, 31], ['XL', 40, 33]].map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table><p className="text-xs opacity-60 mt-2">Sample measurements. Replace with your own chart.</p></details>}
      <details className="max-w-md border-t border-nude pt-4 mt-4 text-sm"><summary className="cursor-pointer">Delivery</summary><p className="mt-3">Sample text: dispatched in 2 to 3 days, delivered in 4 to 7 business days across India. Free shipping above ₹5,000.</p></details></div></section>
    <section className="max-w-7xl mx-auto px-5 py-24"><h2 className="font-display text-4xl mb-8">You may also like</h2><div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">{rel.map(x => <ProductCard key={x.id} p={x} />)}</div></section></>
}
