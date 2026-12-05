import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { useAuth } from '../context/Auth'
import { inr } from '../data/products'
export default function Orders() {
  const { user, loading } = useAuth(), [rows, setRows] = useState<any[] | null>(null), [err, setErr] = useState('')
  useEffect(() => { if (user && supabase) supabase.from('orders').select('id,amount,status,method,created_at').order('created_at', { ascending: false }).then(({ data, error }) => error ? setErr(error.message) : setRows(data)) }, [user])
  if (loading) return <p className="py-32 text-center text-sm">Loading…</p>
  if (!user) return <Navigate to="/login" replace />
  return <section className="max-w-3xl mx-auto px-5 py-24"><h1 className="font-display text-6xl mb-8">Order history</h1>{err && <p role="alert" className="text-sm">{err}</p>}
    {rows?.length === 0 && <p className="text-sm">No orders yet. <Link to="/shop" className="underline">Start shopping</Link></p>}
    <ul>{rows?.map(o => <li key={o.id} className="flex justify-between border-t border-nude py-4 text-sm"><span>{new Date(o.created_at).toLocaleDateString('en-IN')} · {o.id.slice(0, 8)}</span><span>{inr(o.amount)} · {o.status}</span></li>)}</ul></section>
}
