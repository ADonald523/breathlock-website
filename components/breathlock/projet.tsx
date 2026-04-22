"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Lightbulb, Eye, Heart, TrendingUp, Check } from "lucide-react"

function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)

          return () => clearInterval(timer)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [target, hasAnimated])

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString("fr-FR")}{suffix}
    </span>
  )
}

const values = [
  { icon: Shield, label: "Sécurité", color: "#0F6E56" },
  { icon: Lightbulb, label: "Innovation", color: "#F39C12" },
  { icon: Eye, label: "Transparence RGPD", color: "#185FA5" },
  { icon: Heart, label: "Accessibilité", color: "#E63946" },
]

const timeline = [
  {
    year: "2026",
    phase: "Création",
    description: "Création SAS, R&D, premiers prototypes, budget 150 000€",
    color: "#185FA5",
    status: "En cours",
  },
  {
    year: "2027",
    phase: "Certifications",
    description: "Certifications NF + homologation ECE européenne",
    color: "#185FA5",
    status: "Planifié",
  },
  {
    year: "2028",
    phase: "Partenariats",
    description: "Partenariats fabricants OEM, concessionnaires",
    color: "#F39C12",
    status: "À venir",
  },
  {
    year: "2030",
    phase: "Déploiement national",
    description: "Obligation légale France — déploiement à grande échelle",
    color: "#F39C12",
    status: "Objectif",
  },
  {
    year: "2035",
    phase: "Commercialisation",
    description: "Commercialisation à grande échelle, contrat État",
    color: "#0F6E56",
    status: "Vision",
  },
  {
    year: "Après 2035",
    phase: "Expansion",
    description: "Export Europe international",
    color: "#0F6E56",
    status: "Vision",
  },
]

const team = [
  { 
    code: "CF-01", 
    role: "CEO", 
    title: "Directeur Général",
    description: "Vision stratégique, levées de fonds, relations institutionnelles",
    level: 1,
    color: "#0F6E56"
  },
  { 
    code: "CF-02", 
    role: "COO", 
    title: "Directeur des Opérations",
    description: "Supply chain, planning production",
    level: 2,
    color: "#185FA5"
  },
  { 
    code: "CF-04", 
    role: "CMO", 
    title: "Commerce & Marketing",
    description: "B2G, appels d'offres, OEM",
    level: 2,
    color: "#185FA5"
  },
  { 
    code: "CF-05", 
    role: "CFO", 
    title: "Finance",
    description: "BPIFrance, budget 150 000€",
    level: 2,
    color: "#185FA5"
  },
  { 
    code: "CF-03", 
    role: "CTO", 
    title: "Technologie & Produit",
    description: "IA embarquée, certifications NF/ECE",
    level: 3,
    color: "#00B4D8"
  },
  { 
    code: "CF-06", 
    role: "CHRO", 
    title: "Ressources Humaines",
    description: "Recrutements, OKR",
    level: 3,
    color: "#00B4D8"
  },
]

const kpis = [
  { value: 150000, suffix: " €", label: "Budget d'amorçage entièrement financé", color: "#0F6E56" },
  { value: 62, suffix: "%", label: "Marge sur chaque boîtier vendu", color: "#185FA5" },
  { value: 2, prefix: "An ", suffix: "", label: "Rentabilité atteinte dès la 2ème année", color: "#F39C12" },
  { value: 564564, suffix: " €", label: "Bénéfice net prévu en An 3 (2037)", color: "#00B4D8" },
]

const revenueTimeline = [
  { period: "2026-2034", label: "Phase R&D + certifications + financement BPIFrance", status: "development" },
  { period: "2035 (An 1)", label: "CA 243 000€", sub: "Perte normale de lancement (-69 731€)", status: "loss" },
  { period: "2036 (An 2)", label: "CA 620 000€", sub: "Bénéfice 96 732€", status: "profit" },
  { period: "2037 (An 3)", label: "CA 1 740 000€", sub: "Bénéfice 564 564€", status: "profit" },
]

export default function Projet() {
  const headerAnim = useScrollAnimation()
  const visionAnim = useScrollAnimation()
  const teamAnim = useScrollAnimation()
  const financeAnim = useScrollAnimation()
  const timelineAnim = useScrollAnimation()
  const france2030Anim = useScrollAnimation()

  return (
    <div>
      {/* Header */}
      <section 
        ref={headerAnim.ref}
        className={`py-16 lg:py-24 transition-all duration-1000 ${
          headerAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">BreathLock & France 2030 — Objectif 4</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Une startup française innovante, portée par 6 co-fondateurs passionnés, 
            inscrite dans le programme France 2030.
          </p>
        </div>
      </section>

      {/* Vision & Values */}
      <section 
        ref={visionAnim.ref}
        className="py-16 bg-[#F1F5F9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className={`transition-all duration-1000 ${
              visionAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">Notre vision</h2>
              <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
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
                    className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm"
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

            {/* Team Hierarchy */}
            <div className={`transition-all duration-1000 delay-300 ${
              visionAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">Notre équipe fondatrice</h2>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                {/* Level 1: CEO */}
                <div className="flex justify-center mb-4">
                  {team.filter(m => m.level === 1).map((member, index) => (
                    <div 
                      key={index} 
                      className="bg-[#0D1B2A] rounded-xl p-4 text-center border-2"
                      style={{ borderColor: member.color }}
                    >
                      <div 
                        className="w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.role}
                      </div>
                      <p className="text-white font-semibold text-sm">{member.title}</p>
                      <p className="text-[#9ABCDE] text-xs mt-1">{member.description}</p>
                      <span className="text-[#0F6E56] text-xs font-mono">{member.code}</span>
                    </div>
                  ))}
                </div>
                
                {/* Connecting line */}
                <div className="flex justify-center">
                  <div className="w-0.5 h-4 bg-[#2A4A6A]" />
                </div>
                <div className="flex justify-center">
                  <div className="w-3/4 h-0.5 bg-[#2A4A6A]" />
                </div>
                
                {/* Level 2: COO, CMO, CFO */}
                <div className="grid grid-cols-3 gap-3 mt-4 mb-4">
                  {team.filter(m => m.level === 2).map((member, index) => (
                    <div 
                      key={index} 
                      className="bg-[#F1F5F9] rounded-lg p-3 text-center border-t-2"
                      style={{ borderTopColor: member.color }}
                    >
                      <div 
                        className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-xs"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.role}
                      </div>
                      <p className="text-[#0D1B2A] font-semibold text-xs">{member.title}</p>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2">{member.description}</p>
                      <span className="text-[#185FA5] text-xs font-mono">{member.code}</span>
                    </div>
                  ))}
                </div>
                
                {/* Connecting line */}
                <div className="flex justify-center">
                  <div className="w-1/2 h-0.5 bg-[#2A4A6A]" />
                </div>
                
                {/* Level 3: CTO, CHRO */}
                <div className="grid grid-cols-2 gap-3 mt-4 max-w-md mx-auto">
                  {team.filter(m => m.level === 3).map((member, index) => (
                    <div 
                      key={index} 
                      className="bg-[#F1F5F9] rounded-lg p-3 text-center border-t-2"
                      style={{ borderTopColor: member.color }}
                    >
                      <div 
                        className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-xs"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.role}
                      </div>
                      <p className="text-[#0D1B2A] font-semibold text-xs">{member.title}</p>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2">{member.description}</p>
                      <span className="text-[#00B4D8] text-xs font-mono">{member.code}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finance Section */}
      <section 
        ref={financeAnim.ref}
        className="py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl lg:text-3xl font-bold text-white mb-4 text-center transition-all duration-1000 ${
            financeAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Un projet financièrement solide
          </h2>
          <p className={`text-[#9ABCDE] text-center max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-100 ${
            financeAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Modèle économique validé avec rentabilité dès la deuxième année commerciale
          </p>
          
          {/* KPI Cards with animated counters */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
            {kpis.map((kpi, index) => (
              <div
                key={index}
                className={`bg-[#1E3A5F] rounded-xl p-6 text-center border-t-4 transition-all duration-700 ${
                  financeAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ borderTopColor: kpi.color, transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="w-5 h-5 mr-2" style={{ color: kpi.color }} />
                </div>
                <p className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  <AnimatedCounter target={kpi.value} suffix={kpi.suffix} prefix={kpi.prefix || ""} />
                </p>
                <p className="text-[#9ABCDE] text-xs lg:text-sm">{kpi.label}</p>
              </div>
            ))}
          </div>
          
          {/* Revenue Timeline */}
          <div className={`bg-[#1E3A5F]/50 rounded-xl p-6 lg:p-8 transition-all duration-1000 delay-500 ${
            financeAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h3 className="text-xl font-bold text-white mb-6 text-center">Trajectoire financière</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {revenueTimeline.map((item, index) => (
                <div 
                  key={index} 
                  className={`bg-[#0D1B2A] rounded-lg p-4 border-l-4 ${
                    item.status === "profit" ? "border-[#0F6E56]" : 
                    item.status === "loss" ? "border-[#E63946]" : "border-[#185FA5]"
                  }`}
                >
                  <p className="text-[#00B4D8] font-bold text-sm mb-1">{item.period}</p>
                  <p className="text-white font-semibold">{item.label}</p>
                  {item.sub && (
                    <p className={`text-sm mt-1 flex items-center gap-1 ${
                      item.status === "profit" ? "text-[#0F6E56]" : "text-[#E63946]"
                    }`}>
                      {item.status === "profit" && <Check className="w-4 h-4" />}
                      {item.sub}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section 
        ref={timelineAnim.ref}
        className="py-16 lg:py-24 bg-[#1E3A5F]/30"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl lg:text-3xl font-bold text-white mb-12 text-center transition-all duration-1000 ${
            timelineAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Feuille de route
          </h2>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#2A4A6A] md:-translate-x-1/2" />
            
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-6 mb-10 transition-all duration-700 ${
                  timelineAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Dot */}
                <div
                  className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full md:-translate-x-1/2 mt-2 ring-4 ring-[#0D1B2A]"
                  style={{ backgroundColor: item.color }}
                />
                
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="bg-[#1E3A5F] rounded-xl p-5 border-l-4" style={{ borderLeftColor: item.color }}>
                    <div className="flex items-center gap-3 mb-2" style={{ justifyContent: index % 2 === 0 ? "flex-start" : "flex-end" }}>
                      <span
                        className="px-2 py-1 text-xs font-semibold rounded"
                        style={{ backgroundColor: `${item.color}30`, color: item.color }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.year}</h3>
                    <p className="text-[#00B4D8] font-semibold mb-2">{item.phase}</p>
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
      <section 
        ref={france2030Anim.ref}
        className={`py-16 transition-all duration-1000 ${
          france2030Anim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0D1B2A] rounded-xl p-8 border-2 border-[#185FA5]">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-[#185FA5]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-5xl">🇫🇷</span>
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
      <section className="py-16 lg:py-24 bg-gradient-to-r from-[#0F6E56] to-[#185FA5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl lg:text-4xl font-bold text-white mb-4">
            &quot;Rouler libre. Rouler vivant.&quot;
          </blockquote>
          <p className="text-white/80 max-w-xl mx-auto">
            Notre modèle économique : le prix du boîtier est inclus dans le véhicule neuf. 
            Application gratuite. Zéro abonnement. La sécurité n&apos;a pas de surcoût.
          </p>
        </div>
      </section>
    </div>
  )
}
