"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Zap, Target, Plug, BatteryCharging, Users } from "lucide-react"
import type { PageId } from "@/app/page"
import Image from "next/image"

interface AccueilProps {
  onNavigate: (page: PageId) => void
}

const iconBadges = [
  { icon: Shield, label: "SÉCURITÉ" },
  { icon: Zap, label: "RAPIDITÉ" },
  { icon: Target, label: "PRÉCISION" },
  { icon: Plug, label: "INTÉGRATION" },
  { icon: BatteryCharging, label: "AUTONOMIE" },
]

const stats = [
  { value: "1/3", label: "morts route = alcool en France" },
  { value: "0", label: "solution existante sur moto électrique avant nous" },
  { value: "2030", label: "obligation légale cible France 2030" },
  { value: "5 sec", label: "pour souffler et partir" },
]

const features = [
  {
    icon: Shield,
    title: "Sécurité maximale",
    description: "Capteur électrochimique de précision médicale pour une détection fiable à 100%",
  },
  {
    icon: Zap,
    title: "Intelligence artificielle",
    description: "Puce Edge AI TinyML pour une analyse instantanée et anti-fraude avancée",
  },
  {
    icon: Target,
    title: "Application connectée",
    description: "Suivi en temps réel, historique complet et alertes famille automatiques",
  },
  {
    icon: Users,
    title: "Multi-profils",
    description: "Gestion propriétaire, famille et invités 24h avec permissions personnalisées",
  },
  {
    icon: Plug,
    title: "Intégration native",
    description: "Connexion directe au bus CAN de la moto pour un blocage démarreur sécurisé",
  },
  {
    icon: BatteryCharging,
    title: "Anti-fraude 3 couches",
    description: "Reconnaissance faciale IR, analyse souffle et détection arrachement",
  },
]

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

export default function Accueil({ onNavigate }: AccueilProps) {
  const heroAnim = useScrollAnimation()
  const cardsAnim = useScrollAnimation()
  const galleryAnim = useScrollAnimation()
  const badgesAnim = useScrollAnimation()
  const statsAnim = useScrollAnimation()
  const featuresAnim = useScrollAnimation()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-[#0D1B2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Main Grid: Hero Image + Feature Cards */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Left: Large Hero Image */}
            <div
              ref={heroAnim.ref}
              className={`lg:col-span-2 relative rounded-2xl overflow-hidden aspect-[16/10] lg:aspect-[16/9] transition-all duration-1000 ${
                heroAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Image
                src="/images/hero-motorcycle.jpg"
                alt="Moto électrique BreathLock sur route urbaine"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              
              {/* Hero Text Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
                <p className="text-[#0F6E56] font-bold text-sm uppercase tracking-widest mb-3">
                  France 2030 — Objectif 4
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white uppercase leading-tight tracking-tight mb-4">
                  RESPIRER.<br />
                  DÉMARRER.<br />
                  <span className="text-[#0F6E56]">ROULER EN SÉCURITÉ.</span>
                </h1>
                <p className="text-white/80 text-sm lg:text-base max-w-md mb-6">
                  Le 1er boîtier anti-alcool conçu spécifiquement pour motos électriques et hybrides
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => onNavigate("produit")}
                    className="px-5 py-2.5 bg-[#0F6E56] text-white font-bold text-sm uppercase tracking-wide rounded-lg hover:bg-[#0d5a47] transition-all hover:scale-105"
                  >
                    Découvrir le produit
                  </button>
                  <button
                    onClick={() => onNavigate("contact")}
                    className="px-5 py-2.5 border-2 border-white/30 text-white font-bold text-sm uppercase tracking-wide rounded-lg hover:bg-white/10 transition-all"
                  >
                    Partenariat
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Stacked Feature Cards */}
            <div
              ref={cardsAnim.ref}
              className={`flex flex-col gap-6 transition-all duration-1000 delay-300 ${
                cardsAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              {/* Card 1: Technologie Intelligente */}
              <div className="relative rounded-2xl overflow-hidden flex-1 min-h-[200px]">
                <Image
                  src="/images/device-closeup-1.jpg"
                  alt="BreathLock - Technologie intelligente"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-[#0F6E56] rounded-full animate-pulse" />
                    <span className="text-[#0F6E56] text-xs font-bold uppercase tracking-widest">
                      Technologie
                    </span>
                  </div>
                  <h3 className="text-white font-black text-lg uppercase tracking-tight mb-1">
                    TECHNOLOGIE INTELLIGENTE
                  </h3>
                  <p className="text-white/70 text-sm">
                    Analyse du souffle en quelques secondes grâce à l&apos;IA embarquée
                  </p>
                </div>
              </div>

              {/* Card 2: Rapide et Fiable */}
              <div className="relative rounded-2xl overflow-hidden flex-1 min-h-[200px]">
                <Image
                  src="/images/device-closeup-2.jpg"
                  alt="BreathLock - Rapide et fiable"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-[#00B4D8] rounded-full animate-pulse" />
                    <span className="text-[#00B4D8] text-xs font-bold uppercase tracking-widest">
                      Performance
                    </span>
                  </div>
                  <h3 className="text-white font-black text-lg uppercase tracking-tight mb-1">
                    RAPIDE ET FIABLE
                  </h3>
                  <p className="text-white/70 text-sm">
                    Résultat précis en moins de 5 secondes
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: 3 Lifestyle Images */}
          <div
            ref={galleryAnim.ref}
            className={`grid grid-cols-3 gap-4 lg:gap-6 mb-6 transition-all duration-1000 delay-500 ${
              galleryAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] group">
              <Image
                src="/images/rider-dusk.jpg"
                alt="Motard au crépuscule"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] group">
              <Image
                src="/images/motorcycle-front.jpg"
                alt="Moto électrique vue de face"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] group">
              <Image
                src="/images/motorcycle-rear.jpg"
                alt="Moto électrique vue arrière"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            </div>
          </div>

          {/* Bottom Bar: Icon Badges */}
          <div
            ref={badgesAnim.ref}
            className={`bg-[#1E3A5F]/80 backdrop-blur-sm rounded-xl p-4 lg:p-6 transition-all duration-1000 delay-700 ${
              badgesAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex flex-wrap justify-center lg:justify-between items-center gap-4 lg:gap-0">
              {iconBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 lg:px-4"
                >
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-[#0F6E56]/20 rounded-full flex items-center justify-center">
                    <badge.icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#0F6E56]" />
                  </div>
                  <span className="text-white font-bold text-xs lg:text-sm uppercase tracking-wide">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        ref={statsAnim.ref}
        className={`bg-[#F1F5F9] py-16 transition-all duration-1000 ${
          statsAnim.isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm transition-all duration-700 ${
                  statsAnim.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-3xl lg:text-4xl font-bold text-[#0D1B2A] mb-2">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        ref={featuresAnim.ref}
        className="py-16 lg:py-24 bg-[#0D1B2A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${
              featuresAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-4">
              Une technologie complète
            </h2>
            <p className="text-[#9ABCDE] max-w-2xl mx-auto">
              BreathLock combine capteurs de pointe, intelligence artificielle et connectivité 
              pour une sécurité sans compromis.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-[#1E3A5F] border border-[#2A4A6A] rounded-xl p-6 hover:border-[#0F6E56] transition-all duration-500 ${
                  featuresAnim.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="w-12 h-12 bg-[#0F6E56]/20 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#0F6E56]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-[#9ABCDE] text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-gradient-to-r from-[#0F6E56] to-[#185FA5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h2 className="text-2xl lg:text-3xl font-black text-white uppercase tracking-tight">
              Vous êtes constructeur OEM ou investisseur ?
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto">
              Rejoignez l&apos;aventure BreathLock et participez à la révolution de la sécurité routière 
              sur deux-roues électriques.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate("contact")}
                className="px-8 py-3 bg-white text-[#0F6E56] font-bold uppercase tracking-wide rounded-lg hover:bg-gray-100 transition-all hover:scale-105"
              >
                Partenariat OEM
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="px-8 py-3 border-2 border-white text-white font-bold uppercase tracking-wide rounded-lg hover:bg-white/10 transition-all"
              >
                Investir dans BreathLock
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
