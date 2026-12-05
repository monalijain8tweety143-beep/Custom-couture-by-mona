import { useState } from 'react'
import { useTitle } from '../hooks/useTitle'
const TEMPLATE = 'Template text. Replace with your own policy and have it reviewed before launch.'
const P: Record<string, { title: string; body: string[] }> = {
  privacy: { title: 'Privacy policy', body: [TEMPLATE, 'We collect the details you give us at checkout and registration (name, email, phone, address) to fulfil orders and support you. Payment details are handled by Razorpay and never stored on our servers.', 'You can ask us to access or delete your data by contacting us.'] },
  terms: { title: 'Terms and conditions', body: [TEMPLATE, 'Prices are in Indian rupees and include applicable taxes unless stated. We may cancel orders affected by pricing or stock errors and will refund any payment taken.'] },
  'shipping-returns': { title: 'Shipping and returns', body: [TEMPLATE, 'Free shipping on orders above ₹5,000; ₹199 below. Orders dispatch in 2 to 3 days and arrive in 4 to 7 business days.', 'Unworn items can be returned within 7 days of delivery. Made-to-measure pieces are final sale.'] } }
const FAQ = [['How do I find my size?', 'Open the size guide on any product page. Sample chart: replace with your own measurements.'], ['Do you offer Cash on Delivery?', 'Yes, at checkout, where enabled for your pincode.'], ['How long does delivery take?', 'Usually 4 to 7 business days across India.'], ['Can I return an item?', 'Unworn items can be returned within 7 days. See Shipping and returns.']]
export function About() {
  useTitle('About Mona')
  return <><section className="relative h-[70vh] grid items-end text-ivory" style={{ background: "url(/images/about/mona-studio.webp) center/cover, linear-gradient(135deg,#80675C,#171514)" }}><div className="absolute inset-0 bg-onyx/40" /><h1 data-split className="relative max-w-7xl mx-auto w-full px-5 pb-16 font-display text-7xl md:text-9xl leading-[.9]">Made to fit the woman</h1></section>
    <section className="max-w-2xl mx-auto px-5 py-24 space-y-6 text-lg leading-relaxed font-accent italic"><p>Custom Couture by Mona began with a belief: clothes should be made to fit the woman, never the other way round.</p><p className="not-italic font-body text-sm opacity-70">Sample story. Replace with Mona’s own words and photographs.</p></section></>
}
export function Contact() {
  useTitle('Contact us')
  const [f, setF] = useState({ name: '', email: '', message: '' }), [msg, setMsg] = useState(''), to = import.meta.env.VITE_CONTACT_EMAIL as string | undefined
  const send = (e: React.FormEvent) => { e.preventDefault()
    if (f.name.trim().length < 2) return setMsg('Enter your name.'); if (!/^\S+@\S+\.\S+$/.test(f.email)) return setMsg('Enter a valid email address.'); if (f.message.trim().length < 10) return setMsg('Write a message of at least 10 characters.')
    if (!to) return setMsg('Contact email is not configured. Set VITE_CONTACT_EMAIL in .env.')
    location.href = `mailto:${to}?subject=${encodeURIComponent('Enquiry from ' + f.name)}&body=${encodeURIComponent(f.message + '\n\n' + f.email)}`; setMsg('Opening your email app…') }
  const i = 'w-full bg-transparent border-b border-nude py-2 text-sm'
  return <section className="max-w-xl mx-auto px-5 py-24"><h1 className="font-display text-6xl">Contact us</h1><form onSubmit={send} noValidate className="mt-8 space-y-5">
    <div><label htmlFor="cn" className="text-xs">Name</label><input id="cn" className={i} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
    <div><label htmlFor="ce" className="text-xs">Email</label><input id="ce" type="email" className={i} value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></div>
    <div><label htmlFor="cm" className="text-xs">Message</label><textarea id="cm" rows={4} className={i} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} /></div>
    {msg && <p role="status" className="text-sm">{msg}</p>}<button className="bg-onyx text-ivory px-8 py-3 text-sm">Send message</button></form></section>
}
export function Faq() {
  useTitle('FAQ')
  return <section className="max-w-2xl mx-auto px-5 py-24"><h1 className="font-display text-6xl mb-8">FAQ</h1>{FAQ.map(([q, a]) => <details key={q} className="border-t border-nude py-4"><summary className="cursor-pointer">{q}</summary><p className="mt-3 text-sm opacity-80">{a}</p></details>)}</section>
}
export function Policy({ k }: { k: string }) {
  const p = P[k]; useTitle(p.title)
  return <section className="max-w-2xl mx-auto px-5 py-24"><h1 className="font-display text-6xl mb-8">{p.title}</h1><div className="space-y-4 text-sm leading-relaxed">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div></section>
}
export const NotFound = () => <section className="py-32 text-center"><h1 className="font-display text-6xl">Page not found</h1><a href="/" className="underline mt-6 inline-block">Back to home</a></section>
