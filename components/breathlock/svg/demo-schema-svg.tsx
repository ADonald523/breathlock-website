export default function DemoSchemaSVG() {
  return (
    <svg viewBox="0 0 820 400" className="w-full max-w-5xl h-auto min-w-[700px]">
      {/* Background */}
      <rect width="820" height="400" fill="#0D1B2A" rx="12" />

      {/* Step 1: Person */}
      <g transform="translate(40, 80)">
        {/* Human silhouette */}
        <circle cx="40" cy="30" r="20" fill="#485566" />
        <ellipse cx="40" cy="85" rx="25" ry="35" fill="#485566" />
        {/* Arms */}
        <line x1="15" y1="70" x2="5" y2="100" stroke="#485566" strokeWidth="8" strokeLinecap="round" />
        <line x1="65" y1="70" x2="75" y2="100" stroke="#485566" strokeWidth="8" strokeLinecap="round" />
        {/* Legs */}
        <line x1="30" y1="115" x2="25" y2="160" stroke="#485566" strokeWidth="8" strokeLinecap="round" />
        <line x1="50" y1="115" x2="55" y2="160" stroke="#485566" strokeWidth="8" strokeLinecap="round" />
        
        <text x="40" y="190" textAnchor="middle" fill="#F1F5F9" fontSize="11" fontWeight="600">
          Conducteur
        </text>
        <text x="40" y="205" textAnchor="middle" fill="#9ABCDE" fontSize="9">
          arrive
        </text>
      </g>

      {/* Arrow 1 */}
      <g>
        <line x1="110" y1="150" x2="150" y2="150" stroke="#9ABCDE" strokeWidth="2" />
        <polygon points="148,145 158,150 148,155" fill="#9ABCDE" />
      </g>

      {/* Step 2: Camera IR */}
      <g transform="translate(170, 80)">
        {/* Camera body */}
        <rect x="15" y="40" width="50" height="40" rx="4" fill="#1E3A5F" stroke="#F39C12" strokeWidth="2" />
        
        {/* Lens */}
        <circle cx="40" cy="60" r="12" fill="#2a2a4e" stroke="#F39C12" strokeWidth="2" />
        <circle cx="40" cy="60" r="6" fill="#3a3a5e" />
        <circle cx="40" cy="60" r="3" fill="#4a4a6e" />
        
        {/* IR rays - animated */}
        <g className="animate-scan-pulse">
          <line x1="60" y1="50" x2="100" y2="30" stroke="#F39C12" strokeWidth="1" strokeDasharray="4 2" opacity="0.6" />
          <line x1="65" y1="60" x2="105" y2="60" stroke="#F39C12" strokeWidth="1" strokeDasharray="4 2" opacity="0.8" />
          <line x1="60" y1="70" x2="100" y2="90" stroke="#F39C12" strokeWidth="1" strokeDasharray="4 2" opacity="0.6" />
        </g>
        
        {/* Concentric circles */}
        <circle cx="90" cy="60" r="15" fill="none" stroke="#F39C12" strokeWidth="1" opacity="0.3" className="animate-scan-pulse" />
        <circle cx="90" cy="60" r="25" fill="none" stroke="#F39C12" strokeWidth="1" opacity="0.2" className="animate-scan-pulse" style={{ animationDelay: "0.3s" }} />
        
        <text x="55" y="110" textAnchor="middle" fill="#F1F5F9" fontSize="11" fontWeight="600">
          Caméra IR
        </text>
        <text x="55" y="125" textAnchor="middle" fill="#F39C12" fontSize="9">
          Reconnaissance
        </text>
        <text x="55" y="138" textAnchor="middle" fill="#F39C12" fontSize="9">
          faciale
        </text>
      </g>

      {/* Arrow 2 */}
      <g>
        <line x1="280" y1="150" x2="320" y2="150" stroke="#9ABCDE" strokeWidth="2" />
        <polygon points="318,145 328,150 318,155" fill="#9ABCDE" />
      </g>

      {/* Step 3: Mouthpiece with breath */}
      <g transform="translate(340, 80)">
        {/* Mouthpiece */}
        <rect x="20" y="45" width="50" height="25" rx="12" fill="#485566" stroke="#9ABCDE" strokeWidth="2" />
        <ellipse cx="70" cy="57" rx="5" ry="12" fill="#5a6a7a" />
        
        {/* Breath waves - animated */}
        <g className="animate-breath-wave">
          <ellipse cx="90" cy="57" rx="10" ry="6" fill="none" stroke="#00B4D8" strokeWidth="1.5" opacity="0.8" />
        </g>
        <g className="animate-breath-wave" style={{ animationDelay: "0.4s" }}>
          <ellipse cx="105" cy="57" rx="10" ry="6" fill="none" stroke="#00B4D8" strokeWidth="1.5" opacity="0.5" />
        </g>
        <g className="animate-breath-wave" style={{ animationDelay: "0.8s" }}>
          <ellipse cx="120" cy="57" rx="10" ry="6" fill="none" stroke="#00B4D8" strokeWidth="1.5" opacity="0.3" />
        </g>
        
        {/* Timer */}
        <text x="55" y="95" textAnchor="middle" fill="#00B4D8" fontSize="14" fontWeight="bold">
          5 sec
        </text>
        
        <text x="55" y="120" textAnchor="middle" fill="#F1F5F9" fontSize="11" fontWeight="600">
          Embout 360°
        </text>
        <text x="55" y="135" textAnchor="middle" fill="#00B4D8" fontSize="9">
          Souffle
        </text>
      </g>

      {/* Arrow 3 */}
      <g>
        <line x1="450" y1="150" x2="490" y2="150" stroke="#9ABCDE" strokeWidth="2" />
        <polygon points="488,145 498,150 488,155" fill="#9ABCDE" />
      </g>

      {/* Step 4: AI Chip */}
      <g transform="translate(510, 70)">
        {/* Chip background */}
        <rect x="10" y="30" width="70" height="70" rx="4" fill="#1E3A5F" stroke="#9B59B6" strokeWidth="2" />
        
        {/* Circuit grid */}
        <g stroke="#9B59B6" strokeWidth="0.5" opacity="0.4">
          <line x1="20" y1="45" x2="70" y2="45" />
          <line x1="20" y1="60" x2="70" y2="60" />
          <line x1="20" y1="75" x2="70" y2="75" />
          <line x1="20" y1="90" x2="70" y2="90" />
          <line x1="25" y1="40" x2="25" y2="95" />
          <line x1="40" y1="40" x2="40" y2="95" />
          <line x1="55" y1="40" x2="55" y2="95" />
          <line x1="70" y1="40" x2="70" y2="95" />
        </g>
        
        {/* Central pulse */}
        <circle cx="45" cy="65" r="10" fill="#9B59B6" opacity="0.3" className="animate-ai-pulse" />
        <circle cx="45" cy="65" r="6" fill="#9B59B6" className="animate-ai-pulse" />
        
        {/* Timer */}
        <text x="45" y="125" textAnchor="middle" fill="#9B59B6" fontSize="14" fontWeight="bold">
          3 sec
        </text>
        
        <text x="45" y="145" textAnchor="middle" fill="#F1F5F9" fontSize="11" fontWeight="600">
          Puce Edge AI
        </text>
        <text x="45" y="160" textAnchor="middle" fill="#9B59B6" fontSize="9">
          Analyse
        </text>
      </g>

      {/* Arrow 4 - splits into two */}
      <g>
        <line x1="600" y1="150" x2="630" y2="150" stroke="#9ABCDE" strokeWidth="2" />
        {/* Split to green */}
        <line x1="630" y1="150" x2="660" y2="120" stroke="#0F6E56" strokeWidth="2" />
        <polygon points="658,115 668,120 658,125" fill="#0F6E56" />
        {/* Split to red */}
        <line x1="630" y1="150" x2="660" y2="180" stroke="#E63946" strokeWidth="2" />
        <polygon points="658,175 668,180 658,185" fill="#E63946" />
      </g>

      {/* Step 5a: Green Result */}
      <g transform="translate(675, 40)">
        <rect x="0" y="30" width="110" height="70" rx="8" fill="#0A2A12" stroke="#0F6E56" strokeWidth="2" />
        
        {/* LED */}
        <circle cx="25" cy="55" r="10" fill="#00FF88" className="animate-led-green" />
        
        {/* Value */}
        <text x="70" y="55" textAnchor="middle" fill="#00FF88" fontSize="16" fontFamily="monospace" fontWeight="bold">
          0.00
        </text>
        <text x="70" y="70" textAnchor="middle" fill="#9ABCDE" fontSize="10">
          g/L
        </text>
        
        {/* Motorcycle emoji area */}
        <text x="100" y="90" textAnchor="middle" fill="#00FF88" fontSize="12">
          🏍️ ✓
        </text>
        
        <text x="55" y="120" textAnchor="middle" fill="#0F6E56" fontSize="12" fontWeight="bold">
          TU PARS
        </text>
      </g>

      {/* Step 5b: Red Result */}
      <g transform="translate(675, 165)">
        <rect x="0" y="30" width="110" height="90" rx="8" fill="#2A0A0A" stroke="#E63946" strokeWidth="2" />
        
        {/* LED */}
        <circle cx="25" cy="55" r="10" fill="#FF4444" className="animate-led-red" />
        
        {/* Value */}
        <text x="70" y="55" textAnchor="middle" fill="#E63946" fontSize="16" fontFamily="monospace" fontWeight="bold">
          0.80
        </text>
        <text x="70" y="70" textAnchor="middle" fill="#9ABCDE" fontSize="10">
          g/L
        </text>
        
        {/* SMS notification */}
        <rect x="10" y="80" width="90" height="25" rx="4" fill="#F39C12" opacity="0.2" />
        <text x="55" y="97" textAnchor="middle" fill="#F39C12" fontSize="8">
          📍 SMS envoyé
        </text>
        
        <text x="55" y="140" textAnchor="middle" fill="#E63946" fontSize="12" fontWeight="bold">
          BLOQUÉ
        </text>
      </g>

      {/* Bottom labels */}
      <g transform="translate(0, 360)">
        <text x="80" y="20" textAnchor="middle" fill="#9ABCDE" fontSize="10">Étape 1</text>
        <text x="225" y="20" textAnchor="middle" fill="#9ABCDE" fontSize="10">Étape 2</text>
        <text x="395" y="20" textAnchor="middle" fill="#9ABCDE" fontSize="10">Étape 3</text>
        <text x="555" y="20" textAnchor="middle" fill="#9ABCDE" fontSize="10">Étape 4</text>
        <text x="730" y="20" textAnchor="middle" fill="#9ABCDE" fontSize="10">Résultat</text>
      </g>
    </svg>
  )
}
