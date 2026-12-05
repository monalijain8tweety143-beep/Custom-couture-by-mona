import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Loader from './components/Loader'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout from './pages/Checkout'
import Confirmation from './pages/Confirmation'
import Login from './pages/Login'
import Account from './pages/Account'
import Orders from './pages/Orders'
import Admin from './pages/admin/Admin'
import Listing from './pages/Listing'
import ProductPage from './pages/ProductPage'
import { About, Contact, Faq, Policy, NotFound } from './pages/Info'
import CartDrawer from './components/CartDrawer'
import Effects from './animations/Effects'
import { useCatalogue } from './context/Catalogue'
import { Product } from './data/products'
const cl = ['Dresses', 'Ethnic Wear', 'Western Wear', 'Co-ord Sets', 'Tops'], ac = ['Handbags', 'Jewellery', 'Accessories']
const c = (n: string) => (p: Product) => p.category === n
const L: [string, string, string, (p: Product) => boolean][] = [
  ['shop', 'Shop all', 'The full collection.', () => true], ['clothing', 'Clothing', 'Dresses, ethnic wear, co-ords and more.', p => cl.includes(p.category)],
  ['dresses', 'Dresses', 'Silhouettes for every evening.', c('Dresses')], ['ethnic-wear', 'Ethnic wear', 'Zari, chanderi and festive finishes.', c('Ethnic Wear')],
  ['western-wear', 'Western wear', 'Tailored, soft and easy.', c('Western Wear')], ['co-ord-sets', 'Co-ord sets', 'Matched pieces, worn together or apart.', c('Co-ord Sets')],
  ['tops', 'Tops', 'Everyday pieces with polish.', c('Tops')], ['accessories', 'Accessories', 'Handbags and jewellery.', p => ac.includes(p.category)],
  ['handbags', 'Handbags', 'Structured and evening bags.', c('Handbags')], ['jewellery', 'Jewellery', 'Champagne gold details.', c('Jewellery')],
  ['new-arrivals', 'New arrivals', 'The latest pieces.', p => p.isNew], ['best-sellers', 'Best sellers', 'Most loved pieces.', p => p.best]]
const BAN = new Set(['dresses', 'ethnic-wear', 'western-wear', 'co-ord-sets', 'handbags', 'jewellery'])
const V: Record<string, 'magazine' | 'asymmetric' | 'reveal'> = { clothing: 'magazine', accessories: 'asymmetric', 'new-arrivals': 'reveal' }
export default function App() {
  const [loading, setLoading] = useState(true), { pathname } = useLocation(), ready = useCatalogue()
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1800); return () => clearTimeout(t) }, [])
  useEffect(() => scrollTo(0, 0), [pathname])
  useEffect(() => { if (pathname === '/') document.title = 'Custom Couture by Mona | Wear Your Elegance' }, [pathname])
  return <><AnimatePresence>{loading && <Loader />}</AnimatePresence><Effects ready={ready} />
    <Header hero={pathname === '/'} />
    <main key={ready}><motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5 }}><Routes>
      <Route path="/" element={<Home />} />{L.map(([p, t, b, m]) => <Route key={p} path={p} element={<Listing title={t} blurb={b} match={m} variant={V[p]} image={BAN.has(p) ? `/images/categories/${p}.webp` : undefined} />} />)}
      <Route path="product/:id" element={<ProductPage />} /><Route path="cart" element={<Cart />} /><Route path="wishlist" element={<Wishlist />} /><Route path="checkout" element={<Checkout />} /><Route path="order-confirmation" element={<Confirmation />} />
      <Route path="login" element={<Login />} /><Route path="account" element={<Account />} /><Route path="orders" element={<Orders />} /><Route path="admin" element={<Admin />} />
      <Route path="about" element={<About />} /><Route path="contact" element={<Contact />} /><Route path="faq" element={<Faq />} />
      <Route path="privacy" element={<Policy k="privacy" />} /><Route path="terms" element={<Policy k="terms" />} /><Route path="shipping-returns" element={<Policy k="shipping-returns" />} /><Route path="*" element={<NotFound />} /></Routes></motion.div></main>
    <Footer /><CartDrawer /></>
}
