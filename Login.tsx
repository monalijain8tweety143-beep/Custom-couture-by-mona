import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import { useAuth } from '../context/Auth'
export default function Login() {
  const { user } = useAuth(), [reg, setReg] = useState(false), [f, setF] = useState({ name: '', email: '', password: '' }), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/account" replace />
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setMsg('')
    if (!supabase) return setMsg('Accounts are unavailable: the backend is not connected (see README).')
    if (reg && f.name.trim().length < 2) return setMsg('Enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setMsg('Enter a valid email address.')
    if (f.password.length < 8) return setMsg('Password must be at least 8 characters.')
    setBusy(true)
    const { error } = reg ? await supabase.auth.signUp({ email: f.email, password: f.password, options: { data: { name: f.name } } }) : await supabase.auth.signInWithPassword({ email: f.email, password: f.password })
    setBusy(false); if (error) setMsg(error.message); else if (reg) setMsg('Check your email to confirm your account, then sign in.') }
  const inp = (k: 'name' | 'email' | 'password', l: string, t = 'text') => <div className="mt-5"><label htmlFor={k} className="text-xs">{l}</label><input id={k} type={t} autoComplete={k === 'password' ? (reg ? 'new-password' : 'current-password') : k} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} className="w-full bg-transparent border-b border-nude py-2 text-sm" /></div>
  return <section className="max-w-md mx-auto px-5 py-24"><h1 className="font-display text-6xl">{reg ? 'Create account' : 'Sign in'}</h1>
    <form onSubmit={submit} noValidate>{reg && inp('name', 'Full name')}{inp('email', 'Email', 'email')}{inp('password', 'Password', 'password')}
      {msg && <p role="alert" className="text-sm mt-4">{msg}</p>}<button disabled={busy} className="w-full mt-8 bg-onyx text-ivory py-4 text-sm disabled:opacity-50">{busy ? 'Please wait…' : reg ? 'Create account' : 'Sign in'}</button></form>
    <button onClick={() => { setReg(!reg); setMsg('') }} className="mt-6 text-sm underline underline-offset-4">{reg ? 'Have an account? Sign in' : 'New here? Create an account'}</button></section>
}
