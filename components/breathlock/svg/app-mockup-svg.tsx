export default function AppMockupSVG() {
  return (
    <svg viewBox="0 0 280 560" className="w-full max-w-xs h-auto">
      {/* Phone frame */}
      <rect x="10" y="10" width="260" height="540" rx="36" fill="#1a1a1a" />
      <rect x="16" y="16" width="248" height="528" rx="32" fill="#0D1B2A" />
      
      {/* Notch */}
      <rect x="90" y="20" width="100" height="28" rx="14" fill="#1a1a1a" />
      <circle cx="140" cy="34" r="6" fill="#2a2a2a" />
      
      {/* Screen content */}
      <g transform="translate(24, 56)">
        {/* Status bar */}
        <g>
          <text x="10" y="15" fill="#9ABCDE" fontSize="10" fontWeight="500">9:41</text>
          <text x="200" y="15" fill="#9ABCDE" fontSize="10">100%</text>
          <rect x="180" y="8" width="15" height="8" rx="2" fill="none" stroke="#9ABCDE" strokeWidth="1" />
          <rect x="181" y="9" width="13" height="6" rx="1" fill="#0F6E56" />
        </g>
        
        {/* App header */}
        <g transform="translate(0, 30)">
          <text x="0" y="20" fill="#F1F5F9" fontSize="18" fontWeight="bold">🔒 BreathLock</text>
          <text x="0" y="38" fill="#9ABCDE" fontSize="10">Bonjour, Thomas</text>
        </g>
        
        {/* Main dashboard card */}
        <g transform="translate(0, 85)">
          <rect x="0" y="0" width="232" height="140" rx="16" fill="#0A2A12" stroke="#0F6E56" strokeWidth="2" />
          
          {/* Big value */}
          <text x="116" y="55" textAnchor="middle" fill="#00FF88" fontSize="48" fontFamily="monospace" fontWeight="bold">
            0.00
          </text>
          <text x="116" y="75" textAnchor="middle" fill="#9ABCDE" fontSize="12">
            g/L — Dernier test
          </text>
          
          {/* Status badge */}
          <rect x="66" y="90" width="100" height="28" rx="14" fill="#0F6E56" />
          <text x="116" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
            ✓ Apte à conduire
          </text>
        </g>
        
        {/* Stats row */}
        <g transform="translate(0, 240)">
          <rect x="0" y="0" width="110" height="60" rx="12" fill="#1E3A5F" />
          <text x="55" y="25" textAnchor="middle" fill="#00B4D8" fontSize="20" fontWeight="bold">47</text>
          <text x="55" y="45" textAnchor="middle" fill="#9ABCDE" fontSize="10">Tests ce mois</text>
          
          <rect x="122" y="0" width="110" height="60" rx="12" fill="#1E3A5F" />
          <text x="177" y="25" textAnchor="middle" fill="#0F6E56" fontSize="20" fontWeight="bold">100%</text>
          <text x="177" y="45" textAnchor="middle" fill="#9ABCDE" fontSize="10">Taux réussite</text>
        </g>
        
        {/* History section */}
        <g transform="translate(0, 315)">
          <text x="0" y="15" fill="#F1F5F9" fontSize="14" fontWeight="600">Historique récent</text>
          
          {/* History items */}
          <g transform="translate(0, 25)">
            <rect x="0" y="0" width="232" height="44" rx="8" fill="#1E3A5F" />
            <text x="12" y="18" fill="#9ABCDE" fontSize="10">Aujourd&apos;hui 08:32</text>
            <text x="12" y="34" fill="#0F6E56" fontSize="14" fontWeight="600">0.00 g/L</text>
            <circle cx="210" cy="22" r="8" fill="#0F6E56" />
            <text x="210" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10">✓</text>
          </g>
          
          <g transform="translate(0, 52)">
            <rect x="0" y="0" width="232" height="44" rx="8" fill="#1E3A5F" />
            <text x="12" y="18" fill="#9ABCDE" fontSize="10">Hier 19:15</text>
            <text x="12" y="34" fill="#0F6E56" fontSize="14" fontWeight="600">0.00 g/L</text>
            <circle cx="210" cy="22" r="8" fill="#0F6E56" />
            <text x="210" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10">✓</text>
          </g>
          
          <g transform="translate(0, 104)">
            <rect x="0" y="0" width="232" height="44" rx="8" fill="#1E3A5F" />
            <text x="12" y="18" fill="#9ABCDE" fontSize="10">22 avril 14:20</text>
            <text x="12" y="34" fill="#0F6E56" fontSize="14" fontWeight="600">0.00 g/L</text>
            <circle cx="210" cy="22" r="8" fill="#0F6E56" />
            <text x="210" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10">✓</text>
          </g>
        </g>
      </g>
      
      {/* Home indicator */}
      <rect x="100" y="530" width="80" height="5" rx="2.5" fill="#485566" />
    </svg>
  )
}
