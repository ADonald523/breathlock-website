"use client"

import { Shield, Lightbulb, Eye, Heart } from "lucide-react"

const values = [
  { icon: Shield, label: "Sécurité", color: "#0F6E56" },
  { icon: Lightbulb, label: "Innovation", color: "#F39C12" },
  { icon: Eye, label: "Transparence RGPD", color: "#185FA5" },
  { icon: Heart, label: "Accessibilité", color: "#E63946" },
]

const timeline = [
  {
    period: "2026 — 2027",
    phase: "Amorçage",
    budget: "150K€",
    description: "Création SAS, développement prototype fonctionnel, certifications CE & NF, premiers tests terrain",
    color: "#185FA5",
    status: "En cours",
  },
  {
    period: "2028 — 2030",
    phase: "Croissance",
    budget: "Série A",
    description: "Contrats État et collectivités, déploiement réseau OEM, 10 000 boîtiers/an, équipe 25 personnes",
    color: "#F39C12",
    status: "À venir",
  },
  {
    period: "2031 — 2035",
    phase: "Expansion",
    budget: "2.5M€/an",
    description: "Expansion Europe (Espagne, Italie, Allemagne), 50 000 boîtiers cumulés, partenariats internationaux",
    color: "#0F6E56",
    status: "Objectif",
  },
]

const team = [
  { role: "CEO", name: "Direction générale" },
  { role: "CTO", name: "Technologie & R&D" },
  { role: "COO", name: "Opérations" },
  { role: "CFO", name: "Finance" },
  { role: "CMO", name: "Marketing" },
  { role: "CPO", name: "Produit" },
]

export default function Projet() {
  return (
    <div>
      {/* Header */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Le projet BreathLock</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Une startup française innovante, portée par 6 co-fondateurs passionnés, 
            inscrite dans le programme France 2030 — Objectif 4.
          </p>
        </div>
      </section>

      {/* Vision & Values / Team */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Vision & Values */}
            <div>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">Notre vision</h2>
              <div className="bg-white rounded-xl p-6 mb-6">
                <p className="text-gray-700 mb-4">
                  En France, <strong>1 mort sur 3 sur la route est causé par l&apos;alcool</strong>. 
                  Sur les motos électriques, aucune solution d&apos;éthylotest anti-démarrage n&apos;existait 
                  avant BreathLock.
                </p>
                <p className="text-gray-700">
                  Notre mission : rendre les routes plus sûres en intégrant nativement la prévention 
                  de l&apos;alcool au volant dans chaque moto électrique vendue en France, puis en Europe.
                </p>
              </div>

              <h3 className="text-xl font-semibold text-[#0D1B2A] mb-4">Nos valeurs</h3>
              <div className="grid grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 flex items-center gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${value.color}15` }}
                    >
                      <value.icon className="w-5 h-5" style={{ color: value.color }} />
                    </div>
                    <span className="font-medium text-[#0D1B2A]">{value.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">L&apos;équipe fondatrice</h2>
              <div className="bg-white rounded-xl p-6">
                <p className="text-gray-700 mb-6">
                  6 co-fondateurs aux compétences complémentaires : ingénierie, IA, 
                  hardware embarqué, business development et marketing.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {team.map((member, index) => (
                    <div key={index} className="text-center p-3 bg-[#F1F5F9] rounded-lg">
                      <div className="w-12 h-12 bg-[#185FA5] rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{member.role}</span>
                      </div>
                      <p className="text-xs text-gray-600">{member.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-12 text-center">
            Feuille de route
          </h2>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#2A4A6A] md:-translate-x-1/2" />
            
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-6 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div
                  className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full md:-translate-x-1/2 mt-2"
                  style={{ backgroundColor: item.color }}
                />
                
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="bg-[#1E3A5F] rounded-xl p-6 border-l-4" style={{ borderLeftColor: item.color }}>
                    <div className="flex items-center gap-3 mb-2" style={{ justifyContent: index % 2 === 0 ? "flex-start" : "flex-end" }}>
                      <span
                        className="px-2 py-1 text-xs font-semibold rounded"
                        style={{ backgroundColor: `${item.color}30`, color: item.color }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.period}</h3>
                    <p className="text-[#00B4D8] font-semibold mb-2">
                      {item.phase} — {item.budget}
                    </p>
                    <p className="text-[#9ABCDE] text-sm">{item.description}</p>
                  </div>
                </div>
                
                {/* Spacer */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* France 2030 */}
      <section className="py-16 bg-[#1E3A5F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0D1B2A] rounded-xl p-8 border-2 border-[#185FA5]">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-[#185FA5]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">🇫🇷</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  France 2030 — Objectif 4
                </h3>
                <p className="text-[#9ABCDE] mb-4">
                  BreathLock s&apos;inscrit dans l&apos;Objectif 4 du plan France 2030 : 
                  <strong className="text-[#00B4D8]"> produire 2 millions de véhicules électriques</strong> et 
                  accompagner la transformation de la filière automobile française vers une mobilité plus 
                  sûre et plus propre.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-[#185FA5]/20 text-[#00B4D8] text-sm rounded-full">
                    Véhicules électriques
                  </span>
                  <span className="px-3 py-1 bg-[#185FA5]/20 text-[#00B4D8] text-sm rounded-full">
                    Sécurité routière
                  </span>
                  <span className="px-3 py-1 bg-[#185FA5]/20 text-[#00B4D8] text-sm rounded-full">
                    Innovation française
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key message */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl lg:text-3xl font-bold text-white mb-4 italic">
            &quot;Rouler libre. Rouler vivant.&quot;
          </blockquote>
          <p className="text-[#9ABCDE] max-w-xl mx-auto">
            Notre modèle économique : le prix du boîtier est inclus dans le véhicule neuf. 
            Application gratuite. Zéro abonnement. La sécurité n&apos;a pas de surcoût.
          </p>
        </div>
      </section>
    </div>
  )
}
