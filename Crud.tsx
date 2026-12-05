import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../services/supabase'
export type Field = { key: string; label: string; type: 'text' | 'number' | 'bool' | 'list' | 'images'; req?: boolean }
export default function Crud({ table, fields, pk }: { table: string; fields: Field[]; pk: string }) {
  const [rows, setRows] = useState<any[]>([]), [form, setForm] = useState<Record<string, any>>({}), [msg, setMsg] = useState(''), [edit, setEdit] = useState(false)
  const load = useCallback(async () => { const { data, error } = await supabase!.from(table).select('*'); if (error) setMsg(error.message); else setRows(data || []) }, [table])
  useEffect(() => { load() }, [load])
  const toForm = (r: any) => Object.fromEntries(fields.map(f => [f.key, Array.isArray(r[f.key]) ? r[f.key].join(', ') : r[f.key] ?? (f.type === 'bool' ? false : '')]))
  const save = async (e: React.FormEvent) => { e.preventDefault(); setMsg('')
    const o: Record<string, any> = {}
    for (const f of fields) { const v = form[f.key]; if (f.req && (v === '' || v === undefined)) return setMsg(`${f.label} is required.`)
      if (f.type === 'number') o[f.key] = v === '' || v === undefined ? null : Number(v); else if (f.type === 'list' || f.type === 'images') o[f.key] = String(v || '').split(',').map(x => x.trim()).filter(Boolean); else if (v !== '' && v !== undefined) o[f.key] = v }
    const { error } = await supabase!.from(table).upsert(o); if (error) return setMsg(error.message)
    setForm({}); setEdit(false); setMsg('Saved.'); load() }
  const del = async (r: any) => { if (!confirm('Delete this item?')) return; const { error } = await supabase!.from(table).delete().eq(pk, r[pk]); if (error) setMsg(error.message); else load() }
  const upload = async (file: File) => { const path = `${Date.now()}-${file.name.replace(/\W+/g, '_')}`; const { error } = await supabase!.storage.from('products').upload(path, file); if (error) return setMsg(error.message)
    const url = supabase!.storage.from('products').getPublicUrl(path).data.publicUrl; setForm(f => ({ ...f, images: [f.images, url].filter(Boolean).join(', ') })) }
  const inp = 'w-full bg-transparent border-b border-nude py-2 text-sm'
  return <div><form onSubmit={save} className="grid sm:grid-cols-3 gap-4 mb-8 items-end">{fields.map(f => <div key={f.key} className={f.type === 'images' ? 'sm:col-span-3' : ''}><label className="text-xs" htmlFor={table + f.key}>{f.label}{f.type === 'list' || f.type === 'images' ? ' (comma separated)' : ''}</label>
      {f.type === 'bool' ? <input id={table + f.key} type="checkbox" checked={!!form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.checked })} className="block mt-2" /> : <input id={table + f.key} type={f.type === 'number' ? 'number' : 'text'} readOnly={edit && f.key === pk} value={form[f.key] ?? ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })} className={inp} />}
      {f.type === 'images' && <input type="file" accept="image/*" aria-label="Upload image" onChange={e => e.target.files?.[0] && upload(e.target.files[0])} className="text-xs mt-2" />}</div>)}
    <div className="flex gap-3"><button className="bg-onyx text-ivory px-6 py-2 text-sm">{edit ? 'Update' : 'Add'}</button>{edit && <button type="button" onClick={() => { setForm({}); setEdit(false) }} className="text-sm underline">Cancel</button>}</div></form>
    {msg && <p role="status" className="text-sm mb-4">{msg}</p>}{!rows.length && <p className="text-sm opacity-60">Nothing here yet.</p>}
    <ul>{rows.map(r => <li key={r[pk]} className="flex justify-between gap-4 border-t border-nude py-3 text-sm"><span className="truncate">{fields.slice(0, 3).map(f => String(r[f.key] ?? '')).join(' · ')}</span><span className="shrink-0 space-x-4"><button onClick={() => { setForm(toForm(r)); setEdit(true); scrollTo(0, 0) }} className="underline">Edit</button><button onClick={() => del(r)} className="underline text-red-800">Delete</button></span></li>)}</ul></div>
}
