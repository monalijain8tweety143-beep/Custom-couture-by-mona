import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../services/supabase'
import { useAuth } from '../../context/Auth'
import { inr } from '../../data/products'
import Crud, { Field } from './Crud'
const T = (key: string, label: string, type: Field['type'] = 'text', req = false): Field => ({ key, label, type, req })
const productFields = [T('id', 'ID (e.g. p11)', 'text', true), T('slug', 'Slug', 'text', true), T('sku', 'SKU'), T('name', 'Name', 'text', true), T('featured', 'Featured', 'bool'), T('price', 'Price ₹', 'number', true), T('was', 'Was ₹', 'number'), T('category', 'Category', 'text', true), T('stock', 'Stock', 'number', true), T('in_stock', 'In stock', 'bool'), T('is_new', 'New', 'bool'), T('best', 'Best seller', 'bool'), T('colours', 'Colours (hex)', 'list'), T('sizes', 'Sizes', 'list'), T('description', 'Description'), T('images', 'Images', 'images')]
function Orders() {
  const [rows, setRows] = useState<any[]>([]), [msg, setMsg] = useState('')
  const load = () => supabase!.from('orders').select('id,amount,status,method,customer,created_at').order('created_at', { ascending: false }).then(({ data, error }) => error ? setMsg(error.message) : setRows(data || []))
  useEffect(() => { load() }, [])
  const set = async (id: string, status: string) => { const { error } = await supabase!.from('orders').update({ status }).eq('id', id); if (error) setMsg(error.message); else load() }
  return <div>{msg && <p role="alert" className="text-sm">{msg}</p>}{!rows.length && <p className="text-sm opacity-60">No orders yet.</p>}
    <ul>{rows.map(o => <li key={o.id} className="grid sm:grid-cols-4 gap-2 border-t border-nude py-3 text-sm items-center"><span>{o.id.slice(0, 8)} · {o.customer?.name}</span><span>{inr(o.amount)} · {o.method}</span><span>{new Date(o.created_at).toLocaleDateString('en-IN')}</span>
      <select aria-label="Order status" value={o.status} onChange={e => set(o.id, e.target.value)} className="bg-transparent border-b border-nude">{['pending', 'paid', 'shipped', 'delivered', 'cancelled'].map(s => <option key={s}>{s}</option>)}</select></li>)}</ul></div>
}
function Customers() {
  const [rows, setRows] = useState<any[]>([])
  useEffect(() => { supabase!.from('profiles').select('id,name,role,created_at').then(({ data }) => setRows(data || [])) }, [])
  return <ul>{rows.map(r => <li key={r.id} className="border-t border-nude py-3 text-sm">{r.name || 'No name'} · {r.role} · joined {new Date(r.created_at).toLocaleDateString('en-IN')}</li>)}</ul>
}
const tabs: [string, () => JSX.Element][] = [
  ['Products', () => <Crud table="products" pk="id" fields={productFields} />], ['Orders', () => <Orders />], ['Categories', () => <Crud table="categories" pk="id" fields={[T('name', 'Name', 'text', true), T('parent', 'Parent')]} />],
  ['Coupons', () => <Crud table="coupons" pk="code" fields={[T('code', 'Code', 'text', true), T('percent', 'Percent off', 'number', true), T('active', 'Active', 'bool')]} />],
  ['Banners', () => <Crud table="banners" pk="id" fields={[T('title', 'Title', 'text', true), T('image', 'Image URL'), T('link', 'Link'), T('active', 'Active', 'bool')]} />], ['Customers', () => <Customers />]]
export default function Admin() {
  const { user, role, loading } = useAuth(), [tab, setTab] = useState(0)
  const msg = (m: string, link?: string) => <section className="py-32 text-center px-5"><h1 className="font-display text-5xl">Admin</h1><p className="mt-4 text-sm">{m}</p>{link && <Link to={link} className="underline mt-4 inline-block">Sign in</Link>}</section>
  if (!supabase) return msg('The backend is not connected. Add Supabase keys to .env and run supabase/schema.sql.')
  if (loading) return msg('Loading…')
  if (!user) return msg('Sign in with an admin account.', '/login')
  if (role !== 'admin') return msg('This account is not an admin.')
  const Tab = tabs[tab][1]
  return <section className="max-w-6xl mx-auto px-5 py-16"><h1 className="font-display text-6xl mb-8">Admin dashboard</h1>
    <div role="tablist" className="flex flex-wrap gap-6 border-b border-nude mb-8 text-sm">{tabs.map(([n], i) => <button key={n} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`pb-3 ${tab === i ? 'border-b-2 border-gold' : 'opacity-60'}`}>{n}</button>)}</div><Tab /></section>
}
