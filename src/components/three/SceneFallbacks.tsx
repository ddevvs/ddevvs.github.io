export function HeroOrbFallback() {
  return (
    <div
      className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="ambient-emerald absolute left-[42%] top-[36%] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl lg:left-[68%]" />
      <div className="ambient-blue absolute left-[58%] top-[52%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl lg:left-[74%]" />
      <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] lg:ml-[38%] lg:h-[440px] lg:w-[440px]">
        <div className="animate-orbit-slow absolute inset-0 rounded-full border border-[#22ff88]/25 shadow-[0_0_50px_rgba(34,255,136,0.12)]" />
        <div className="animate-orbit-reverse absolute inset-7 rounded-full border border-[#38bdf8]/30" />
        <div className="animate-orbit-slow absolute inset-14 rounded-full border border-dashed border-[#8b5cf6]/30" />
        <div className="animate-pulse-soft absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#1e293b_0%,#090d14_55%,#050505_100%)] shadow-[inset_0_0_40px_rgba(34,255,136,0.22),0_0_90px_rgba(56,189,248,0.16)] ring-1 ring-white/10" />
      </div>
    </div>
  )
}

export function AboutOrbFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-64 w-64 sm:h-72 sm:w-72">
        <div className="animate-orbit-slow absolute inset-0 rounded-3xl border border-[#22ff88]/30" />
        <div className="animate-orbit-reverse absolute inset-6 rotate-45 rounded-2xl border border-[#38bdf8]/30" />
        <div className="animate-float-gentle absolute inset-16 flex items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#0f172a] via-[#071412] to-[#050505] shadow-[0_0_60px_rgba(34,255,136,0.18)]">
          <span className="font-mono-tech text-xs tracking-[0.25em] text-[#22ff88]">D/DEV</span>
        </div>
      </div>
    </div>
  )
}
