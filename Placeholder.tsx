export default function Placeholder({ title }: { title: string }) {
  return <section className="max-w-3xl mx-auto px-5 py-32 text-center"><h1 className="font-display text-6xl">{title}</h1><p className="mt-6 text-sm opacity-70">This page is routed but not built yet. It is scheduled for a later phase.</p></section>
}
