import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Parallax from '../animations/Parallax'
const cats = [['Dresses', '/dresses'], ['Ethnic Wear', '/ethnic-wear'], ['Western Wear', '/western-wear'], ['Co-ord Sets', '/co-ord-sets'], ['Accessories', '/accessories'], ['Handbags', '/handbags']]
const tones = ['#80675C', '#B69A70', '#D9C7B5', '#171514', '#80675C', '#B69A70']
const IG = (import.meta.env.VITE_INSTAGRAM_URL as string | undefined) || 'https://www.instagram.com/'
const quotes = [['The fit felt made for me. Every detail is considered.', 'Priya S., Mumbai'], ['Wore the Anarkali to a wedding and was asked about it all evening.', 'Ananya R., Bengaluru'], ['Packaging, quality and finish, all quietly luxurious.', 'Meera K., Delhi']]
export default function Home() {
  const ref = useRef(null), { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const [q, setQ] = useState(0), [mail, setMail] = useState(''), [msg, setMsg] = useState('')
  const sub = (e: React.FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(mail)) return setMsg('Enter a valid email address.'); setMsg('Newsletter backend is not connected yet (Phase 4). Nothing was saved.') }
  return <>
    <section ref={ref} className="relative h-screen min-h-[640px] overflow-hidden bg-onyx text-ivory grid items-end">
      <motion.div style={{ y, backgroundImage: 'url(/images/hero/homepage-hero.webp), linear-gradient(135deg,#80675C 0%,#171514 75%)' }} className="absolute inset-0 -top-10 bg-cover bg-center" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.6, ease: [.7, 0, .2, 1] }} />
      <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-onyx/30" />
      <div className="relative max-w-7xl mx-auto w-full px-5 pb-20">
        <motion.h1 className="font-display font-light text-6xl md:text-9xl leading-[.9] max-w-4xl" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1.2 }}>Elegance is an attitude.</motion.h1>
        <motion.p className="mt-6 max-w-md text-sm" initial={{ opacity: 0 }} animate={{ opacity: .8 }} transition={{ delay: 1.6 }}>Dresses, ethnic wear and accessories, cut and finished for the woman who dresses with intent.</motion.p>
        <motion.div className="mt-8 flex gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>
          <Link data-magnetic to="/shop" className="bg-gold text-onyx px-8 py-4 text-sm hover:bg-ivory transition-colors">Shop now</Link>
          <Link data-magnetic to="/about" className="border border-ivory/60 px-8 py-4 text-sm hover:bg-ivory hover:text-onyx transition-colors">Discover more</Link></motion.div></div></section>
    <section className="max-w-7xl mx-auto px-5 py-24"><h2 data-split className="font-display text-5xl mb-10">Shop by category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-stagger="y">{cats.map(([n, p], i) => <Link key={p} to={p} className={`relative group overflow-hidden ${i % 3 === 1 ? 'aspect-[3/4] md:mt-10' : 'aspect-[4/5]'}`} style={{ background: `linear-gradient(160deg,${tones[i]},#171514 150%)` }}>
        <img src={`/images/categories${p}.webp`} alt="" loading="lazy" onError={e => (e.currentTarget.style.display = 'none')} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        <span className="absolute bottom-4 left-4 font-display text-3xl text-ivory">{n}</span></Link>)}</div></section>
    <section className="max-w-7xl mx-auto px-5"><div className="flex items-end justify-between mb-10"><h2 data-split className="font-display text-5xl">New arrivals</h2><Link to="/new-arrivals" className="text-sm underline underline-offset-4">View all</Link></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10" data-stagger="y">{products.filter(p => p.isNew).slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}</div>
      <p className="text-xs opacity-50 mt-6">Sample inventory for demonstration. Add your photographs to public/images.</p></section>
    <section className="mt-24 bg-mocha text-ivory relative overflow-hidden"><span aria-hidden className="float-ring" /><div className="max-w-7xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-10 items-center"><Parallax src="/images/hero/editorial-banner.webp" label="Editorial campaign" className="aspect-[4/5]" />
      <div><h2 className="font-display text-6xl leading-none">The Noor edit</h2><p className="mt-6 max-w-sm text-sm opacity-90">Silk, zari and soft structure, designed to move from daylight to the last dance.</p><Link to="/new-arrivals" className="inline-block mt-8 bg-ivory text-onyx px-8 py-4 text-sm">Explore the edit</Link></div></div></section>
    <section className="max-w-7xl mx-auto px-5 py-24"><h2 data-split className="font-display text-5xl mb-10">Best sellers</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10" data-stagger="y">{products.filter(p => p.best).slice(0, 4).map(p => <ProductCard key={p.id} p={p} />)}</div></section>
    <section className="max-w-7xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-12 items-center"><Parallax src="/images/about/mona-studio.webp" label="Mona at work" className="aspect-[4/5]" /><div><h2 data-split className="font-display text-5xl">Our story</h2><p className="mt-6 font-accent italic text-lg">Custom Couture by Mona began with a belief: clothes should be made to fit the woman, never the other way round.</p><Link to="/about" className="inline-block mt-8 underline underline-offset-4 text-sm">Read the story</Link></div></section>
    <section className="max-w-3xl mx-auto px-5 py-24 text-center" aria-live="polite"><blockquote key={q} className="font-display text-3xl md:text-4xl">“{quotes[q][0]}”</blockquote><p className="mt-4 text-sm">{quotes[q][1]}</p>
      <div className="mt-6 flex justify-center gap-3">{quotes.map((_, i) => <button key={i} onClick={() => setQ(i)} aria-label={`Testimonial ${i + 1}`} className={`w-2 h-2 rounded-full ${i === q ? 'bg-onyx' : 'bg-nude'}`} />)}</div></section>
    <section className="max-w-7xl mx-auto px-5 pb-24"><h2 data-split className="font-display text-5xl mb-8">On Instagram</h2><div data-stagger="y" className="grid grid-cols-3 md:grid-cols-6 gap-2">{[1, 2, 3, 4, 5, 6].map(n => <a key={n} href={IG} target="_blank" rel="noopener noreferrer" aria-label={`Instagram inspiration ${n}`} className="aspect-square relative overflow-hidden group" style={{ background: `linear-gradient(${120 + n * 25}deg,${tones[n % 6]},#171514 160%)` }}><img src={products[n - 1]?.image} alt="" loading="lazy" onError={e => (e.currentTarget.style.display = 'none')} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" /></a>)}</div></section>
    <section className="drift py-20"><form onSubmit={sub} className="max-w-xl mx-auto px-5 text-center" noValidate><h2 className="font-display text-4xl">Join the list</h2><div className="mt-6 flex"><label htmlFor="em" className="sr-only">Email</label><input id="em" value={mail} onChange={e => setMail(e.target.value)} placeholder="Email address" className="flex-1 bg-ivory px-4 py-3 text-sm" /><button className="bg-onyx text-ivory px-6 text-sm">Subscribe</button></div>{msg && <p className="mt-3 text-sm" role="status">{msg}</p>}</form></section>
  </>
}
