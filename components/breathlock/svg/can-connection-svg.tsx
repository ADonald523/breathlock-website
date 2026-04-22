export default function CanConnectionSVG() {
  return (
    <svg viewBox="0 0 700 200" className="w-full max-w-3xl h-auto min-w-[500px]">
      {/* Background */}
      <rect width="700" height="200" fill="transparent" />

      {/* BreathLock Device */}
      <g transform="translate(50, 60)">
        <rect x="0" y="0" width="100" height="80" rx="8" fill="#1E3A5F" stroke="#185FA5" strokeWidth="2" />
        <circle cx="25" cy="25" r="6" fill="#00FF88" className="animate-led-green" />
        <rect x="70" y="30" width="25" height="15" rx="7" fill="#485566" />
        <text x="50" y="60" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="600">BreathLock</text>
        <text x="50" y="72" textAnchor="middle" fill="#9ABCDE" fontSize="8">Boîtier</text>
      </g>

      {/* Connection Line 1 */}
      <g>
        <line x1="155" y1="100" x2="220" y2="100" stroke="#185FA5" strokeWidth="3" />
        <polygon points="215,95 225,100 215,105" fill="#185FA5" />
        <text x="187" y="90" textAnchor="middle" fill="#9ABCDE" fontSize="9">Bus CAN</text>
      </g>

      {/* ECU Central */}
      <g transform="translate(230, 50)">
        <rect x="0" y="0" width="120" height="100" rx="8" fill="#0D1B2A" stroke="#F39C12" strokeWidth="2" />
        {/* Circuit board pattern */}
        <g stroke="#F39C12" strokeWidth="0.5" opacity="0.3">
          <line x1="10" y1="20" x2="110" y2="20" />
          <line x1="10" y1="40" x2="110" y2="40" />
          <line x1="10" y1="60" x2="110" y2="60" />
          <line x1="10" y1="80" x2="110" y2="80" />
          <line x1="30" y1="10" x2="30" y2="90" />
          <line x1="60" y1="10" x2="60" y2="90" />
          <line x1="90" y1="10" x2="90" y2="90" />
        </g>
        {/* Chip */}
        <rect x="40" y="35" width="40" height="30" rx="2" fill="#F39C12" opacity="0.3" stroke="#F39C12" />
        <circle cx="60" cy="50" r="8" fill="#F39C12" opacity="0.5" />
        <text x="60" y="25" textAnchor="middle" fill="#F39C12" fontSize="11" fontWeight="600">ECU</text>
        <text x="60" y="78" textAnchor="middle" fill="#F39C12" fontSize="9">Calculateur</text>
        <text x="60" y="92" textAnchor="middle" fill="#9ABCDE" fontSize="8">Central</text>
      </g>

      {/* Connection Line 2 */}
      <g>
        <line x1="355" y1="100" x2="420" y2="100" stroke="#F39C12" strokeWidth="3" />
        <polygon points="415,95 425,100 415,105" fill="#F39C12" />
        <text x="387" y="90" textAnchor="middle" fill="#9ABCDE" fontSize="9">Signal</text>
      </g>

      {/* Starter/Ignition */}
      <g transform="translate(430, 50)">
        <rect x="0" y="0" width="100" height="100" rx="8" fill="#1E3A5F" stroke="#0F6E56" strokeWidth="2" />
        {/* Ignition icon */}
        <circle cx="50" cy="45" r="25" fill="none" stroke="#0F6E56" strokeWidth="2" />
        <path d="M50 25 L50 45 L65 55" stroke="#0F6E56" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="50" cy="45" r="5" fill="#0F6E56" />
        <text x="50" y="85" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="600">Démarreur</text>
        <text x="50" y="97" textAnchor="middle" fill="#9ABCDE" fontSize="8">Moteur</text>
      </g>

      {/* Connection Line 3 */}
      <g>
        <line x1="535" y1="100" x2="580" y2="100" stroke="#0F6E56" strokeWidth="3" />
        <polygon points="575,95 585,100 575,105" fill="#0F6E56" />
      </g>

      {/* Result LED */}
      <g transform="translate(590, 60)">
        <rect x="0" y="0" width="80" height="80" rx="8" fill="#0A2A12" stroke="#0F6E56" strokeWidth="2" />
        <circle cx="40" cy="35" r="18" fill="#00FF88" className="animate-led-green" />
        <text x="40" y="65" textAnchor="middle" fill="#00FF88" fontSize="14" fontWeight="bold">GO</text>
      </g>

      {/* Labels at bottom */}
      <g transform="translate(0, 175)">
        <text x="100" y="0" textAnchor="middle" fill="#9ABCDE" fontSize="10">1. Test alcool</text>
        <text x="290" y="0" textAnchor="middle" fill="#9ABCDE" fontSize="10">2. Analyse IA</text>
        <text x="480" y="0" textAnchor="middle" fill="#9ABCDE" fontSize="10">3. Autorisation</text>
        <text x="630" y="0" textAnchor="middle" fill="#9ABCDE" fontSize="10">4. Démarrage</text>
      </g>
    </svg>
  )
}
