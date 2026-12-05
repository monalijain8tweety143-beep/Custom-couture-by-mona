import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Parallax from '../animations/Parallax'
import { Product, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useTitle } from '../hooks/useTitle'
type Props = { title: string; blurb: string; match: (p: Product) => boolean; variant?: 'magazine' | 'asymmetric' | 'reveal'; image?: string }
export default function Listing({ title, blurb, match, variant, image }: Props) {
  const [sp, setSp] = useSearchParams(), q = (sp.get('q') || '').toLowerCase()
  useTitle(title)
  const base = useMemo(() => products.filter(match), [match])
  const [cat, setCat] = useState('All'), [max, setMax] = useState(6000), [size, setSize] = useState('All'), [col, setCol] = useState('All'), [stock, setStock] = useState(false), [sort, setSort] = useState('newest')
  const cats = ['All', ...new Set(base.map(p => p.category))], sizes = ['All', ...new Set(base.flatMap(p => p.sizes))], cols = ['All', ...new Set(base.flatMap(p => p.colours))]
  const list = base.filter(p => (cat === 'All' || p.category === cat) && p.price <= max && (!q || (p.name + ' ' + p.category + ' ' + p.sku).toLowerCase().includes(q)) && (size === 'All' || p.sizes.includes(size)) && (col === 'All' || p.colours.includes(col)) && (!stock || p.inStock))
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : Number(b.isNew) - Number(a.isNew))
  const sel = 'bg-transparent border-b border-nude py-2 text-sm w-full'
  return <section className="max-w-7xl mx-auto px-5 py-16">
    {image && <Parallax src={image} label={title} className="h-48 md:h-72 mb-10" />}<h1 data-split className="font-display text-6xl">{title}</h1><p className="mt-3 text-sm max-w-md opacity-70">{blurb}</p>
    <details className="mt-10 md:open" open><summary className="cursor-pointer text-sm md:hidden mb-4">Filters and sort</summary>
      <div className="grid grid-cols-2 md:grid-cols-7 gap-4 items-end">
        <label className="text-xs">Search<input value={sp.get('q') || ''} onChange={e => setSp(e.target.value ? { q: e.target.value } : {}, { replace: true })} className={sel} placeholder="Name or SKU" /></label>
        <label className="text-xs">Category<select className={sel} value={cat} onChange={e => setCat(e.target.value)}>{cats.map(c => <option key={c}>{c}</option>)}</select></label>
        <label className="text-xs">Size<select className={sel} value={size} onChange={e => setSize(e.target.value)}>{sizes.map(c => <option key={c}>{c}</option>)}</select></label>
        <div className="text-xs">Colour<div className="flex gap-2 mt-2 flex-wrap">{cols.map(c => <button key={c} onClick={() => setCol(c)} aria-pressed={col === c} aria-label={c === 'All' ? 'All colours' : `Colour ${c}`} className={`h-6 rounded-full border text-[10px] ${c === 'All' ? 'px-2' : 'w-6'} ${col === c ? 'ring-1 ring-offset-2 ring-onyx' : 'border-nude'}`} style={c === 'All' ? undefined : { background: c }}>{c === 'All' ? 'All' : ''}</button>)}</div></div>
        <label className="text-xs">Up to ₹{max.toLocaleString('en-IN')}<input type="range" min={1000} max={6000} step={500} value={max} onChange={e => setMax(+e.target.value)} className="w-full accent-[#B69A70]" /></label>
        <label className="text-xs flex items-center gap-2 pb-2"><input type="checkbox" checked={stock} onChange={e => setStock(e.target.checked)} />In stock only</label>
        <label className="text-xs">Sort<select className={sel} value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></details>
    <p className="mt-8 text-sm opacity-60" role="status">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
    {list.length ? <div data-stagger={variant === 'reveal' ? 'clip' : 'y'} className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">{list.map((p, i) => <div key={p.id} className={variant === 'magazine' && i === 0 ? 'col-span-2 lg:row-span-2' : variant === 'asymmetric' && i % 2 ? 'lg:mt-16' : ''}><ProductCard p={p} /></div>)}</div>
      : <p className="py-24 text-center">Nothing matches these filters. Widen the price range or reset the size and colour.</p>}
    <p className="text-xs opacity-50 mt-10">Sample inventory for demonstration.</p></section>
}
