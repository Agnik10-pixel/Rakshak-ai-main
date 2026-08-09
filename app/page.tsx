import { ArrowUpRight, BrainCircuit, Network, ShieldCheck, TriangleAlert } from 'lucide-react'

const signals = [
  { label: 'Digital arrest', value: 'High confidence', score: '92', tone: 'danger' },
  { label: 'UPI mule network', value: '3 connected incidents', score: '81', tone: 'warning' },
  { label: 'Investment fraud', value: 'Emerging pattern', score: '68', tone: 'info' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl bg-cyan-400 text-slate-950"><ShieldCheck size={21} /></div>
          <span className="font-mono text-sm font-bold tracking-[0.28em]">RAKSHAK AI</span>
        </div>
        <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#platform" className="transition hover:text-white">Platform</a>
          <a href="#signals" className="transition hover:text-white">Threat signals</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </div>
        <a href="#platform" className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-cyan-400 hover:text-cyan-300">Open command center</a>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pt-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-300"><span className="size-1.5 rounded-full bg-cyan-300" /> Intelligence layer online</div>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.04em] text-white md:text-7xl">See the fraud network <span className="text-cyan-300">before it spreads.</span></h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-slate-400">Rakshak AI turns scattered complaints into explainable threat intelligence. Detect scams, connect entities, and give investigators the signal they need next.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#platform" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Explore the platform <ArrowUpRight size={17} /></a><a href="#signals" className="rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500">View live signals</a></div>
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-slate-800 pt-6"><div><p className="font-mono text-2xl text-white">500+</p><p className="mt-1 text-xs text-slate-500">synthetic incidents</p></div><div><p className="font-mono text-2xl text-white">50+</p><p className="mt-1 text-xs text-slate-500">linked clusters</p></div><div><p className="font-mono text-2xl text-white">24/7</p><p className="mt-1 text-xs text-slate-500">threat monitoring</p></div></div>
        </div>

        <div id="platform" className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur"><div className="flex items-center justify-between border-b border-slate-800 pb-4"><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Command center</p><p className="mt-1 text-sm font-medium">Threat overview</p></div><span className="rounded bg-emerald-400/10 px-2 py-1 font-mono text-[10px] text-emerald-300">LIVE</span></div><div className="grid grid-cols-2 gap-3 py-5"><div className="rounded-2xl bg-slate-800/80 p-4"><TriangleAlert className="text-rose-300" size={19} /><p className="mt-5 font-mono text-3xl">27</p><p className="mt-1 text-xs text-slate-500">high risk alerts</p></div><div className="rounded-2xl bg-slate-800/80 p-4"><Network className="text-cyan-300" size={19} /><p className="mt-5 font-mono text-3xl">14</p><p className="mt-1 text-xs text-slate-500">active clusters</p></div></div><div className="rounded-2xl border border-slate-800 p-4"><div className="mb-4 flex items-center justify-between"><p className="text-xs font-medium text-slate-300">Network activity</p><p className="font-mono text-[10px] text-cyan-300">+18.4%</p></div><div className="flex h-24 items-end gap-2">{[32,44,38,58,51,72,63,86,76,92,84,100].map((height, i) => <div key={i} className="flex-1 rounded-t bg-cyan-400/70" style={{ height: `${height}%` }} />)}</div></div></div>
      </section>

      <section id="signals" className="border-y border-slate-800 bg-slate-900/40"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10"><div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Signal desk</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Patterns worth investigating</h2></div><p className="max-w-sm text-sm leading-6 text-slate-500">Every score is explainable, reviewable, and clearly labeled as an AI-generated lead.</p></div><div className="grid gap-4 md:grid-cols-3">{signals.map((signal) => <article key={signal.label} className="rounded-2xl border border-slate-800 bg-slate-950 p-5"><div className="flex items-center justify-between"><BrainCircuit size={19} className={signal.tone === 'danger' ? 'text-rose-300' : signal.tone === 'warning' ? 'text-amber-300' : 'text-cyan-300'} /><span className="font-mono text-2xl text-white">{signal.score}</span></div><h3 className="mt-8 font-medium text-slate-200">{signal.label}</h3><p className="mt-1 text-sm text-slate-500">{signal.value}</p><div className="mt-5 h-1 rounded-full bg-slate-800"><div className={`h-1 rounded-full ${signal.tone === 'danger' ? 'w-[92%] bg-rose-300' : signal.tone === 'warning' ? 'w-[81%] bg-amber-300' : 'w-[68%] bg-cyan-300'}`} /></div></article>)}</div></div></section>

      <footer id="about" className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-10 text-xs text-slate-500 md:flex-row md:items-center md:justify-between lg:px-10"><p>Rakshak AI · Public safety intelligence prototype</p><p>All data is synthetic. AI outputs require human verification.</p></footer>
    </main>
  )
}
