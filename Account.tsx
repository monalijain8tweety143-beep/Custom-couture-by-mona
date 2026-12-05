import { Link, Navigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { useAuth } from '../context/Auth'
export default function Account() {
  const { user, role, loading } = useAuth()
  if (loading) return <p className="py-32 text-center text-sm">Loading…</p>
  if (!user) return <Navigate to="/login" replace />
  return <section className="max-w-2xl mx-auto px-5 py-24"><h1 className="font-display text-6xl">My account</h1><p className="mt-4 text-sm">{user.email}</p>
    <div className="mt-8 flex flex-wrap gap-4 text-sm"><Link to="/orders" className="border border-onyx px-6 py-3">Order history</Link><Link to="/wishlist" className="border border-onyx px-6 py-3">Wishlist</Link>{role === 'admin' && <Link to="/admin" className="bg-onyx text-ivory px-6 py-3">Admin dashboard</Link>}
      <button onClick={() => supabase?.auth.signOut()} className="underline underline-offset-4 px-2">Sign out</button></div></section>
}
