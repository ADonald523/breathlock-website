export default function ExplodedViewSVG() {
  return (
    <svg viewBox="0 0 780 320" className="w-full max-w-4xl h-auto min-w-[600px]">
      <defs>
        <filter id="glow-cyan">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background */}
      <rect width="780" height="320" fill="#0D1B2A" />

      {/* === LEFT: Boîtier Face === */}
      <g transform="translate(40, 60)">
        <text x="60" y="-10" textAnchor="middle" fill="#9ABCDE" fontSize="12" fontWeight="600">
          BOÎTIER FACE
        </text>
        
        {/* Main body */}
        <rect x="10" y="10" width="100" height="140" rx="8" fill="#1E3A5F" stroke="#2A4A6A" strokeWidth="2" />
        
        {/* LED Screen */}
        <rect x="20" y="25" width="80" height="40" rx="4" fill="#0A2A12" stroke="#0F6E56" strokeWidth="1" />
        <text x="60" y="50" textAnchor="middle" fill="#00FF88" fontSize="16" fontFamily="monospace" fontWeight="bold">
          0.00
        </text>
        <text x="60" y="60" textAnchor="middle" fill="#9ABCDE" fontSize="8">
          g/L
        </text>
        
        {/* LED indicator */}
        <circle cx="30" y="80" r="5" fill="#00FF88" className="animate-led-green" />
        <text x="42" y="83" fill="#9ABCDE" fontSize="8">LED</text>
        
        {/* Camera IR */}
        <circle cx="60" cy="95" r="10" fill="#1a1a2e" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="60" cy="95" r="6" fill="#2a2a4e" />
        <circle cx="60" cy="95" r="3" fill="#4a4a6e" />
        <text x="60" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="8">Caméra IR</text>
        
        {/* USB-C Port */}
        <rect x="45" y="130" width="30" height="8" rx="2" fill="#F39C12" stroke="#F39C12" strokeWidth="1" />
        <text x="60" y="148" textAnchor="middle" fill="#F39C12" fontSize="8">USB-C</text>
        
        {/* Mouthpiece */}
        <rect x="110" y="55" width="30" height="20" rx="10" fill="#9ABCDE" stroke="#485566" strokeWidth="1" />
        <ellipse cx="140" cy="65" rx="4" ry="10" fill="#6a8aa0" />
        <text x="125" y="90" textAnchor="middle" fill="#9ABCDE" fontSize="8">Embout 360°</text>
      </g>

      {/* Connection lines */}
      <g stroke="#485566" strokeWidth="1" strokeDasharray="4 2">
        <line x1="165" y1="100" x2="240" y2="60" />
        <line x1="165" y1="130" x2="240" y2="120" />
        <line x1="165" y1="160" x2="240" y2="180" />
        <line x1="165" y1="190" x2="240" y2="240" />
      </g>

      {/* === CENTER: Composants Internes === */}
      <g transform="translate(250, 30)">
        <text x="90" y="0" textAnchor="middle" fill="#9ABCDE" fontSize="12" fontWeight="600">
          COMPOSANTS INTERNES
        </text>

        {/* Capteur Électrochimique */}
        <g transform="translate(0, 20)">
          <rect x="0" y="0" width="180" height="50" rx="6" fill="#0D1B2A" stroke="#00B4D8" strokeWidth="2" filter="url(#glow-cyan)" />
          <rect x="10" y="10" width="40" height="30" rx="3" fill="#00B4D8" opacity="0.3" />
          <circle cx="30" cy="25" r="8" fill="#00B4D8" opacity="0.6" />
          <text x="100" y="22" textAnchor="middle" fill="#00B4D8" fontSize="10" fontWeight="600">
            Capteur
          </text>
          <text x="100" y="35" textAnchor="middle" fill="#00B4D8" fontSize="10" fontWeight="600">
            Électrochimique
          </text>
        </g>

        {/* Puce Edge AI */}
        <g transform="translate(0, 80)">
          <rect x="0" y="0" width="180" height="50" rx="6" fill="#0D1B2A" stroke="#9B59B6" strokeWidth="2" />
          {/* Circuit lines */}
          <g stroke="#9B59B6" strokeWidth="0.5" opacity="0.5">
            <line x1="10" y1="15" x2="50" y2="15" />
            <line x1="10" y1="25" x2="50" y2="25" />
            <line x1="10" y1="35" x2="50" y2="35" />
            <line x1="15" y1="10" x2="15" y2="40" />
            <line x1="25" y1="10" x2="25" y2="40" />
            <line x1="35" y1="10" x2="35" y2="40" />
            <line x1="45" y1="10" x2="45" y2="40" />
          </g>
          {/* Central pulse */}
          <circle cx="30" cy="25" r="6" fill="#9B59B6" className="animate-ai-pulse" />
          <text x="110" y="22" textAnchor="middle" fill="#9B59B6" fontSize="10" fontWeight="600">
            Puce Edge AI
          </text>
          <text x="110" y="35" textAnchor="middle" fill="#9B59B6" fontSize="10" fontWeight="600">
            TinyML
          </text>
        </g>

        {/* Batterie USB-C */}
        <g transform="translate(0, 140)">
          <rect x="0" y="0" width="180" height="50" rx="6" fill="#0D1B2A" stroke="#F39C12" strokeWidth="2" />
          <rect x="10" y="10" width="50" height="30" rx="3" fill="#F39C12" opacity="0.3" />
          <rect x="60" y="18" width="5" height="14" rx="1" fill="#F39C12" opacity="0.5" />
          {/* Battery level bars */}
          <rect x="15" y="15" width="8" height="20" rx="1" fill="#F39C12" opacity="0.8" />
          <rect x="26" y="15" width="8" height="20" rx="1" fill="#F39C12" opacity="0.8" />
          <rect x="37" y="15" width="8" height="20" rx="1" fill="#F39C12" opacity="0.8" />
          <rect x="48" y="15" width="8" height="20" rx="1" fill="#F39C12" opacity="0.4" />
          <text x="115" y="22" textAnchor="middle" fill="#F39C12" fontSize="10" fontWeight="600">
            Batterie USB-C
          </text>
          <text x="115" y="35" textAnchor="middle" fill="#F39C12" fontSize="10" fontWeight="600">
            30 jours
          </text>
        </g>

        {/* Bluetooth BLE */}
        <g transform="translate(0, 200)">
          <rect x="0" y="0" width="180" height="50" rx="6" fill="#0D1B2A" stroke="#0F6E56" strokeWidth="2" />
          {/* Bluetooth icon */}
          <path d="M30 15 L30 35 L40 25 L30 15 L20 25 L30 35" fill="none" stroke="#0F6E56" strokeWidth="2" />
          <circle cx="30" cy="25" r="12" fill="none" stroke="#0F6E56" strokeWidth="1" opacity="0.5" className="animate-scan-pulse" />
          <text x="110" y="22" textAnchor="middle" fill="#0F6E56" fontSize="10" fontWeight="600">
            Bluetooth BLE
          </text>
          <text x="110" y="35" textAnchor="middle" fill="#0F6E56" fontSize="10" fontWeight="600">
            5.0
          </text>
        </g>
      </g>

      {/* Connection lines to right */}
      <g stroke="#485566" strokeWidth="1" strokeDasharray="4 2">
        <line x1="440" y1="80" x2="480" y2="100" />
        <line x1="440" y1="140" x2="480" y2="160" />
        <line x1="440" y1="200" x2="480" y2="220" />
      </g>

      {/* === RIGHT: Connexion Système === */}
      <g transform="translate(490, 60)">
        <text x="130" y="-10" textAnchor="middle" fill="#9ABCDE" fontSize="12" fontWeight="600">
          INTÉGRATION VÉHICULE
        </text>

        {/* Bus CAN */}
        <rect x="0" y="30" width="260" height="160" rx="8" fill="#1E3A5F" opacity="0.3" stroke="#2A4A6A" strokeWidth="1" />
        
        {/* BreathLock Box mini */}
        <rect x="20" y="50" width="60" height="40" rx="4" fill="#1E3A5F" stroke="#185FA5" strokeWidth="2" />
        <circle cx="35" cy="70" r="4" fill="#00FF88" className="animate-led-green" />
        <text x="50" y="105" textAnchor="middle" fill="#9ABCDE" fontSize="8">BreathLock</text>

        {/* Arrow */}
        <path d="M85 70 L115 70" stroke="#185FA5" strokeWidth="2" markerEnd="url(#arrow)" />
        <polygon points="115,65 125,70 115,75" fill="#185FA5" />

        {/* ECU */}
        <rect x="130" y="50" width="60" height="40" rx="4" fill="#0D1B2A" stroke="#F39C12" strokeWidth="2" />
        <text x="160" y="68" textAnchor="middle" fill="#F39C12" fontSize="8" fontWeight="600">ECU</text>
        <text x="160" y="80" textAnchor="middle" fill="#F39C12" fontSize="7">Calculateur</text>
        <text x="160" y="105" textAnchor="middle" fill="#9ABCDE" fontSize="8">Bus CAN</text>

        {/* Arrow */}
        <path d="M195 70 L215 70" stroke="#F39C12" strokeWidth="2" />
        <polygon points="215,65 225,70 215,75" fill="#F39C12" />

        {/* Starter */}
        <circle cx="240" cy="70" r="20" fill="#0D1B2A" stroke="#0F6E56" strokeWidth="2" />
        <text x="240" y="74" textAnchor="middle" fill="#0F6E56" fontSize="8" fontWeight="600">START</text>
        <text x="240" y="105" textAnchor="middle" fill="#9ABCDE" fontSize="8">Démarreur</text>

        {/* Result indicators */}
        <g transform="translate(20, 130)">
          {/* Green result */}
          <rect x="0" y="0" width="100" height="40" rx="4" fill="#0A2A12" stroke="#0F6E56" strokeWidth="2" />
          <circle cx="20" cy="20" r="8" fill="#00FF88" className="animate-led-green" />
          <text x="60" y="17" textAnchor="middle" fill="#00FF88" fontSize="9" fontWeight="600">OK</text>
          <text x="60" y="28" textAnchor="middle" fill="#9ABCDE" fontSize="7">TU PARS</text>
          
          {/* Red result */}
          <rect x="120" y="0" width="100" height="40" rx="4" fill="#2A0A0A" stroke="#E63946" strokeWidth="2" />
          <circle cx="140" cy="20" r="8" fill="#FF4444" className="animate-led-red" />
          <text x="180" y="17" textAnchor="middle" fill="#E63946" fontSize="9" fontWeight="600">STOP</text>
          <text x="180" y="28" textAnchor="middle" fill="#9ABCDE" fontSize="7">BLOQUÉ</text>
        </g>
      </g>
    </svg>
  )
}
