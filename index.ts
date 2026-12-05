// Supabase Edge Function (Deno). Needs secrets: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET. Not deployed yet.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, content-type' }
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  const { items, customer, method, coupon } = await req.json()
  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const jwt = (req.headers.get('authorization') || '').replace('Bearer ', '')
  const { data: u } = await db.auth.getUser(jwt)
  const { data: prods } = await db.from('products').select('id,price,in_stock').in('id', items.map((i: any) => i.id))
  let subtotal = 0
  for (const i of items) { const p = prods?.find(x => x.id === i.id); if (!p || !p.in_stock) return new Response(JSON.stringify({ error: 'Item unavailable' }), { status: 400, headers: cors }); subtotal += p.price * Math.min(10, Math.max(1, i.qty)) }
  const { data: c } = coupon ? await db.from('coupons').select('percent').eq('code', String(coupon).toUpperCase()).eq('active', true).maybeSingle() : { data: null }
  const after = subtotal - Math.round(subtotal * (c?.percent ?? 0) / 100), total = after + (after >= 5000 ? 0 : 199)
  const { data: order, error } = await db.from('orders').insert({ user_id: u?.user?.id ?? null, items, customer, method, coupon, amount: total, status: 'pending' }).select('id').single()
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: cors })
  let razorpayOrderId
  if (method === 'razorpay') {
    const r = await fetch('https://api.razorpay.com/v1/orders', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + btoa(`${Deno.env.get('RAZORPAY_KEY_ID')}:${Deno.env.get('RAZORPAY_KEY_SECRET')}`) }, body: JSON.stringify({ amount: total * 100, currency: 'INR', receipt: order.id }) })
    if (!r.ok) return new Response(JSON.stringify({ error: 'Payment gateway error' }), { status: 502, headers: cors })
    razorpayOrderId = (await r.json()).id; await db.from('orders').update({ razorpay_order_id: razorpayOrderId }).eq('id', order.id)
  }
  return new Response(JSON.stringify({ orderId: order.id, razorpayOrderId, amount: total }), { headers: { ...cors, 'Content-Type': 'application/json' } })
})
