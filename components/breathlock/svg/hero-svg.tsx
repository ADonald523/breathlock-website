export default function HeroSVG() {
  return (
    <svg viewBox="0 0 400 300" className="w-full max-w-lg h-auto">
      {/* Background glow */}
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00B4D8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0D1B2A" stopOpacity="0" />
        </radialGradient>
        <filter id="blur">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      
      <ellipse cx="200" cy="240" rx="150" ry="30" fill="url(#glow)" />
      
      {/* Motorcycle silhouette */}
      <g>
        {/* Rear wheel */}
        <circle cx="100" cy="220" r="35" fill="none" stroke="#485566" strokeWidth="4" />
        <circle cx="100" cy="220" r="25" fill="none" stroke="#485566" strokeWidth="2" />
        <circle cx="100" cy="220" r="8" fill="#485566" />
        
        {/* Front wheel */}
        <circle cx="300" cy="220" r="35" fill="none" stroke="#485566" strokeWidth="4" />
        <circle cx="300" cy="220" r="25" fill="none" stroke="#485566" strokeWidth="2" />
        <circle cx="300" cy="220" r="8" fill="#485566" />
        
        {/* Frame */}
        <path
          d="M100 220 L150 160 L200 140 L260 160 L300 220"
          fill="none"
          stroke="#485566"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Seat */}
        <path
          d="M140 160 Q170 130 210 140"
          fill="none"
          stroke="#485566"
          strokeWidth="8"
          strokeLinecap="round"
        />
        
        {/* Tank */}
        <ellipse cx="180" cy="145" rx="25" ry="12" fill="#1E3A5F" stroke="#485566" strokeWidth="2" />
        
        {/* Handlebars */}
        <path
          d="M250 130 Q270 120 285 135"
          fill="none"
          stroke="#485566"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Fork */}
        <line x1="260" y1="160" x2="300" y2="185" stroke="#485566" strokeWidth="4" />
      </g>
      
      {/* Dashboard */}
      <g>
        <rect x="220" y="100" width="60" height="35" rx="4" fill="#0D1B2A" stroke="#185FA5" strokeWidth="2" />
        {/* Screen */}
        <rect x="225" y="105" width="50" height="25" rx="2" fill="#0A2A12" />
        {/* Display text */}
        <text x="250" y="122" textAnchor="middle" fill="#00FF88" fontSize="14" fontFamily="monospace" fontWeight="bold">
          0.00
        </text>
        <text x="250" y="128" textAnchor="middle" fill="#9ABCDE" fontSize="6" fontFamily="sans-serif">
          g/L
        </text>
      </g>
      
      {/* BreathLock Device */}
      <g>
        {/* Main body */}
        <rect x="160" y="85" width="50" height="30" rx="4" fill="#1E3A5F" stroke="#185FA5" strokeWidth="2" />
        
        {/* LED indicator - animated green */}
        <circle cx="175" cy="100" r="4" fill="#00FF88" className="animate-led-green" />
        
        {/* Mouthpiece */}
        <rect x="210" y="95" width="20" height="10" rx="5" fill="#485566" />
        <ellipse cx="230" cy="100" rx="3" ry="5" fill="#5a6a7a" />
        
        {/* Connection cable - dashed */}
        <path
          d="M185 115 Q200 130 220 120"
          fill="none"
          stroke="#185FA5"
          strokeWidth="2"
          strokeDasharray="4 2"
          className="animate-circuit-flow"
        />
      </g>
      
      {/* Label callout */}
      <g>
        <line x1="185" y1="75" x2="185" y2="55" stroke="#9ABCDE" strokeWidth="1" />
        <circle cx="185" cy="52" r="3" fill="#00B4D8" />
        <rect x="100" y="30" width="170" height="24" rx="4" fill="#1E3A5F" fillOpacity="0.9" />
        <text x="185" y="46" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="500">
          BreathLock — Intégré tableau de bord
        </text>
      </g>
      
      {/* Breath waves animation */}
      <g>
        <ellipse cx="245" cy="100" rx="8" ry="4" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.6" className="animate-breath-wave" style={{ animationDelay: "0s" }} />
        <ellipse cx="255" cy="100" rx="8" ry="4" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.4" className="animate-breath-wave" style={{ animationDelay: "0.5s" }} />
        <ellipse cx="265" cy="100" rx="8" ry="4" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.2" className="animate-breath-wave" style={{ animationDelay: "1s" }} />
      </g>
    </svg>
  )
}
