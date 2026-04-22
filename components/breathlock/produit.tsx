"use client"

import { useEffect, useRef, useState } from "react"
import { Check, User, Users, Clock, Cpu, Brain, Smartphone, Shield, Zap, Lock, HardDrive, Download } from "lucide-react"
import ExplodedViewSVG from "./svg/exploded-view-svg"
import CanConnectionSVG from "./svg/can-connection-svg"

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

const keySpecs = [
  {
    icon: Cpu,
    title: "Capteur électrochimique",
    description: "Éthanol haute précision",
    color: "#0F6E56",
  },
  {
    icon: Brain,
    title: "IA embarquée",
    description: "Détecte alcool, fatigue et drogues simultanément",
    color: "#185FA5",
  },
  {
    icon: Smartphone,
    title: "Anti-fraude",
    description: "Reconnaissance faciale infrarouge + signature respiratoire unique",
    color: "#00B4D8",
  },
  {
    icon: Users,
    title: "Multi-profils",
    description: "Propriétaire, famille, invité temporaire 24h",
    color: "#F39C12",
  },
  {
    icon: Zap,
    title: "100% autonome",
    description: "Batterie USB-C autonomie 30 jours",
    color: "#0F6E56",
  },
  {
    icon: Lock,
    title: "Anti-arrachement 3 couches",
    description: "Vis Torx + capteur + verrouillage bus CAN",
    color: "#E63946",
  },
  {
    icon: HardDrive,
    title: "Mémoire interne",
    description: "500 tests stockés",
    color: "#185FA5",
  },
  {
    icon: Download,
    title: "Appli mobile gratuite",
    description: "iOS/Android — zéro abonnement",
    color: "#00B4D8",
  },
]

const antiFraud = [
  {
    layer: "Couche 1",
    title: "Reconnaissance faciale IR",
    description: "La caméra infrarouge vérifie l'identité du conducteur avant chaque test",
  },
  {
    layer: "Couche 2",
    title: "Analyse du souffle",
    description: "L'IA détecte les tentatives de fraude (ballon, air comprimé, souffle tiers)",
  },
  {
    layer: "Couche 3",
    title: "Détection d'arrachement",
    description: "Toute tentative de manipulation déclenche une alerte et bloque le véhicule",
  },
]

const profiles = [
  {
    icon: User,
    title: "Propriétaire",
    description: "Accès complet, gestion des profils, historique détaillé et paramètres avancés",
    color: "#0F6E56",
  },
  {
    icon: Users,
    title: "Famille",
    description: "Accès standard avec notifications automatiques vers le propriétaire",
    color: "#185FA5",
  },
  {
    icon: Clock,
    title: "Invité 24h",
    description: "Accès temporaire limité à 24 heures, idéal pour les prêts ponctuels",
    color: "#00B4D8",
  },
]

export default function Produit() {
  const headerAnim = useScrollAnimation()
  const specsAnim = useScrollAnimation()
  const explodedAnim = useScrollAnimation()
  const canAnim = useScrollAnimation()
  const antiFraudAnim = useScrollAnimation()
  const profilesAnim = useScrollAnimation()
  const pricingAnim = useScrollAnimation()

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
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Le boîtier BreathLock</h1>
          <p className="text-[#9ABCDE] max-w-3xl mx-auto text-lg">
            Un boîtier compact IP67 intégrant capteur électrochimique, intelligence artificielle 
            Edge AI et connectivité native pour une sécurité sans compromis.
          </p>
        </div>
      </section>

      {/* Key Specs Grid */}
      <section 
        ref={specsAnim.ref}
        className="py-8 lg:py-16 bg-[#1E3A5F]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Caractéristiques clés
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {keySpecs.map((spec, index) => (
              <div
                key={index}
                className={`bg-[#0D1B2A] rounded-xl p-5 border border-[#2A4A6A] hover:border-[#0F6E56] transition-all duration-500 ${
                  specsAnim.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${spec.color}20` }}
                >
                  <spec.icon className="w-6 h-6" style={{ color: spec.color }} />
                </div>
                <h3 className="text-white font-semibold mb-1 text-sm lg:text-base">{spec.title}</h3>
                <p className="text-[#9ABCDE] text-xs lg:text-sm">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exploded View SVG */}
      <section 
        ref={explodedAnim.ref}
        className={`py-8 lg:py-16 overflow-x-auto transition-all duration-1000 ${
          explodedAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Vue éclatée du boîtier
          </h2>
          <div className="flex justify-center">
            <ExplodedViewSVG />
          </div>
        </div>
      </section>

      {/* CAN Connection SVG */}
      <section 
        ref={canAnim.ref}
        className={`py-8 lg:py-16 bg-[#1E3A5F]/30 transition-all duration-1000 ${
          canAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Connexion au système véhicule
          </h2>
          <div className="flex justify-center overflow-x-auto">
            <CanConnectionSVG />
          </div>
        </div>
      </section>

      {/* Anti-fraud Section */}
      <section 
        ref={antiFraudAnim.ref}
        className="py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Anti-fraude 3 couches
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {antiFraud.map((item, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-xl p-6 transition-all duration-700 ${
                  antiFraudAnim.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-[#E63946]/10 text-[#E63946] text-sm font-bold rounded-full">
                    {item.layer}
                  </span>
                </div>
                <h3 className="font-bold text-[#0D1B2A] text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-profiles */}
      <section 
        ref={profilesAnim.ref}
        className="py-16 bg-[#F1F5F9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0D1B2A] mb-8 text-center">
            Gestion multi-profils
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {profiles.map((profile, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 border-t-4 transition-all duration-700 ${
                  profilesAnim.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ borderTopColor: profile.color, transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${profile.color}15` }}
                >
                  <profile.icon className="w-6 h-6" style={{ color: profile.color }} />
                </div>
                <h3 className="text-lg font-semibold text-[#0D1B2A] mb-2">{profile.title}</h3>
                <p className="text-gray-600 text-sm">{profile.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section 
        ref={pricingAnim.ref}
        className={`py-16 lg:py-24 transition-all duration-1000 ${
          pricingAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Tarification transparente
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#1E3A5F] rounded-xl p-6 border border-[#2A4A6A] text-center">
              <div className="w-14 h-14 bg-[#0F6E56]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-[#0F6E56]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Boîtier BreathLock</h3>
              <p className="text-[#0F6E56] font-bold text-xl mb-2">Inclus</p>
              <p className="text-[#9ABCDE] text-sm">Prix intégré dans le prix de la moto (intégration OEM en usine)</p>
            </div>
            
            <div className="bg-[#1E3A5F] rounded-xl p-6 border border-[#2A4A6A] text-center">
              <div className="w-14 h-14 bg-[#185FA5]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-7 h-7 text-[#185FA5]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Étalonnage annuel</h3>
              <p className="text-[#185FA5] font-bold text-xl mb-2">50€/an</p>
              <p className="text-[#9ABCDE] text-sm">Par boîtier, obligatoire pour garantir la précision</p>
            </div>
            
            <div className="bg-[#1E3A5F] rounded-xl p-6 border border-[#2A4A6A] text-center">
              <div className="w-14 h-14 bg-[#00B4D8]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-7 h-7 text-[#00B4D8]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Application mobile</h3>
              <p className="text-[#00B4D8] font-bold text-xl mb-2">GRATUITE</p>
              <p className="text-[#9ABCDE] text-sm">iOS/Android, zéro abonnement, à vie</p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-[#0F6E56] rounded-full">
              <Check className="w-6 h-6 text-white" />
              <span className="text-white font-semibold text-lg">
                Zéro frais caché — Zéro abonnement
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
