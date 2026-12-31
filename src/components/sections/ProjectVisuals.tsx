import type { ProjectVisualType } from '../../data/portfolio'

export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  if (type === 'fraud') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_65%_35%,rgba(34,255,136,0.18),rgba(8,14,16,0.96)_68%)] p-6">
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="fs-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#22ff88" stopOpacity="0.1" />
              <stop offset="55%" stopColor="#22ff88" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="fs-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22ff88" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#22ff88" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Subtle telemetry lines */}
          {[38, 76, 114, 152].map((y) => (
            <line key={y} x1="18" y1={y} x2="342" y2={y} stroke="white" strokeOpacity="0.06" />
          ))}
          {/* Risk waveform area */}
          <path
            d="M18 142 L62 128 L98 134 L132 104 L168 118 L206 54 L236 122 L274 96 L312 110 L342 84 L342 168 L18 168 Z"
            fill="url(#fs-fill)"
          />
          <path
            d="M18 142 L62 128 L98 134 L132 104 L168 118 L206 54 L236 122 L274 96 L312 110 L342 84"
            fill="none"
            stroke="url(#fs-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Anomaly beacon */}
          <circle cx="206" cy="54" r="18" fill="#22ff88" fillOpacity="0.12" className="animate-pulse-soft" />
          <circle cx="206" cy="54" r="7" fill="#050505" stroke="#22ff88" strokeWidth="2.4" />
          <circle cx="206" cy="54" r="2.5" fill="#22ff88" />
          {/* Model pill nodes */}
          <rect x="22" y="18" width="96" height="22" rx="11" fill="#0b1414" stroke="#22ff88" strokeOpacity="0.4" />
          <text x="70" y="32" textAnchor="middle" fill="#22ff88" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ANOMALY SCAN
          </text>
          <rect x="226" y="22" width="112" height="22" rx="11" fill="#0b1118" stroke="#38bdf8" strokeOpacity="0.35" />
          <text x="282" y="36" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            RF · XGB · LR
          </text>
        </svg>
      </div>
    )
  }

  if (type === 'deals') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.2),rgba(8,11,18,0.96)_68%)] p-6">
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          {/* Layered floating deal feed cards */}
          <g className="animate-float-gentle">
            <rect
              x="44"
              y="26"
              width="210"
              height="48"
              rx="12"
              fill="#0d1522"
              stroke="#38bdf8"
              strokeOpacity="0.45"
            />
            <circle cx="68" cy="50" r="10" fill="#38bdf8" fillOpacity="0.18" />
            <rect x="88" y="40" width="104" height="7" rx="3.5" fill="#f5f7fa" fillOpacity="0.82" />
            <rect x="88" y="53" width="66" height="5" rx="2.5" fill="#38bdf8" fillOpacity="0.6" />
            <rect x="210" y="41" width="32" height="18" rx="9" fill="#22ff88" fillOpacity="0.16" />
          </g>
          <rect
            x="92"
            y="84"
            width="224"
            height="48"
            rx="12"
            fill="#0b121c"
            stroke="white"
            strokeOpacity="0.14"
          />
          <circle cx="116" cy="108" r="10" fill="#22ff88" fillOpacity="0.18" />
          <rect x="136" y="98" width="118" height="7" rx="3.5" fill="#f5f7fa" fillOpacity="0.7" />
          <rect x="136" y="111" width="76" height="5" rx="2.5" fill="#a1a8b5" fillOpacity="0.45" />

          {/* Signal dispatch paths */}
          <path
            d="M254 50 C295 50 302 68 302 84"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.6"
            strokeDasharray="4 4"
          />
          <path
            d="M196 132 C196 150 156 154 128 154"
            fill="none"
            stroke="#22ff88"
            strokeOpacity="0.55"
            strokeDasharray="4 4"
          />
          <rect x="34" y="142" width="102" height="24" rx="12" fill="#0d1824" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="85" y="157" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            TELEGRAM API
          </text>
          <rect x="236" y="144" width="90" height="22" rx="11" fill="#0c1518" stroke="white" strokeOpacity="0.16" />
          <text x="281" y="158" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            FASTAPI · PG
          </text>
        </svg>
      </div>
    )
  }

  if (type === 'influencer') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_55%_45%,rgba(139,92,246,0.22),rgba(8,9,16,0.96)_68%)] p-6">
        <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="ai-orb" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.9" />
              <stop offset="48%" stopColor="#8b5cf6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.2" />
            </radialGradient>
          </defs>
          {/* Orbiting neural rings */}
          <ellipse
            cx="180"
            cy="95"
            rx="116"
            ry="34"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.35"
            transform="rotate(-14 180 95)"
          />
          <ellipse
            cx="180"
            cy="95"
            rx="94"
            ry="28"
            fill="none"
            stroke="#a78bfa"
            strokeOpacity="0.55"
            transform="rotate(18 180 95)"
          />
          {/* Central persona core */}
          <circle cx="180" cy="95" r="46" fill="url(#ai-orb)" className="animate-pulse-soft" />
          <circle cx="180" cy="95" r="46" fill="none" stroke="#c4b5fd" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon
            points="180,62 208,95 180,128 152,95"
            fill="none"
            stroke="#f5f7fa"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <circle cx="180" cy="95" r="9" fill="#f5f7fa" fillOpacity="0.88" />
          <circle cx="82" cy="112" r="4" fill="#38bdf8" />
          <circle cx="272" cy="74" r="4.5" fill="#22ff88" />
          <text x="180" y="172" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="JetBrains Mono, monospace">
            DIGITAL PERSONA · HUGGING FACE
          </text>
        </svg>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_70%_50%,rgba(56,189,248,0.18),rgba(8,10,16,0.96)_70%)] p-6">
      <svg viewBox="0 0 360 190" className="h-full w-full" aria-hidden="true">
        {/* iPhone silhouette */}
        <rect
          x="42"
          y="42"
          width="58"
          height="108"
          rx="12"
          fill="#0b1018"
          stroke="#38bdf8"
          strokeOpacity="0.65"
          strokeWidth="1.6"
        />
        <rect x="61" y="49" width="20" height="4" rx="2" fill="#38bdf8" fillOpacity="0.5" />
        <rect x="52" y="64" width="38" height="62" rx="6" fill="#0f172a" />
        <circle cx="71" cy="95" r="10" fill="#22ff88" fillOpacity="0.24" stroke="#22ff88" strokeOpacity="0.7" />

        {/* Stream beam */}
        <path
          d="M108 82 C136 82 142 82 172 82"
          stroke="#22ff88"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <path
          d="M108 98 C136 98 142 98 172 98"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M108 114 C136 114 142 114 172 114"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <text x="140" y="70" textAnchor="middle" fill="#22ff88" fontSize="8" fontFamily="JetBrains Mono, monospace">
          STREAM
        </text>

        {/* Mac display silhouette */}
        <rect
          x="180"
          y="36"
          width="142"
          height="96"
          rx="10"
          fill="#0b1018"
          stroke="white"
          strokeOpacity="0.25"
          strokeWidth="1.6"
        />
        <rect x="190" y="46" width="122" height="76" rx="5" fill="#0d1522" />
        <circle cx="251" cy="84" r="18" fill="#38bdf8" fillOpacity="0.16" stroke="#38bdf8" strokeOpacity="0.55" />
        <polygon points="246,75 262,84 246,93" fill="#22ff88" />
        <rect x="166" y="135" width="170" height="8" rx="4" fill="#1e293b" stroke="white" strokeOpacity="0.12" />
        <text x="251" y="166" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          iOS → macOS LOW-OVERHEAD CONCEPT
        </text>
      </svg>
    </div>
  )
}
