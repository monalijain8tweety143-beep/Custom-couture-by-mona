import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../context/Store'
import ProductCard from '../components/ProductCard'
export default function Wishlist() {
  const { wish } = useStore(), list = products.filter(p => wish.includes(p.id))
  return <section className="max-w-7xl mx-auto px-5 py-16"><h1 className="font-display text-6xl">Wishlist</h1>
    {list.length ? <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>
      : <div className="py-24 text-center"><p>Nothing saved yet. Tap the heart on any piece to keep it here.</p><Link to="/shop" className="inline-block mt-6 underline underline-offset-4">Browse the collection</Link></div>}</section>
}
