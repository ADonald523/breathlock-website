"use client"

import { Shield, Cpu, Smartphone, Users, Zap, Lock } from "lucide-react"
import type { PageId } from "@/app/page"
import HeroSVG from "./svg/hero-svg"

interface AccueilProps {
  onNavigate: (page: PageId) => void
}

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
    icon: Cpu,
    title: "Intelligence artificielle",
    description: "Puce Edge AI TinyML pour une analyse instantanée et anti-fraude avancée",
  },
  {
    icon: Smartphone,
    title: "Application connectée",
    description: "Suivi en temps réel, historique complet et alertes famille automatiques",
  },
  {
    icon: Users,
    title: "Multi-profils",
    description: "Gestion propriétaire, famille et invités 24h avec permissions personnalisées",
  },
  {
    icon: Zap,
    title: "Intégration native",
    description: "Connexion directe au bus CAN de la moto pour un blocage démarreur sécurisé",
  },
  {
    icon: Lock,
    title: "Anti-fraude 3 couches",
    description: "Reconnaissance faciale IR, analyse souffle et détection arrachement",
  },
]

export default function Accueil({ onNavigate }: AccueilProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="space-y-8">
              <div>
                <p className="text-[#00B4D8] font-semibold mb-2">France 2030 — Objectif 4</p>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight text-balance">
                  La moto qui refuse de démarrer si tu as bu
                </h1>
              </div>
              <p className="text-lg text-[#9ABCDE] max-w-xl text-pretty">
                BreathLock est la première solution d&apos;éthylotest anti-démarrage intégrée nativement 
                aux motos électriques. Sécurité · Confiance · Innovation.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate("comment-ca-marche")}
                  className="px-6 py-3 bg-[#0F6E56] text-white font-semibold rounded-lg hover:bg-[#0d5a47] transition-colors"
                >
                  Découvrir le fonctionnement
                </button>
                <button
                  onClick={() => onNavigate("contact")}
                  className="px-6 py-3 border-2 border-[#185FA5] text-white font-semibold rounded-lg hover:bg-[#185FA5] transition-colors"
                >
                  Devenir partenaire
                </button>
              </div>
              <p className="text-sm text-[#9ABCDE] italic">
                &quot;Rouler libre. Rouler vivant.&quot;
              </p>
            </div>

            {/* Right: SVG Animation */}
            <div className="flex justify-center lg:justify-end">
              <HeroSVG />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#F1F5F9] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm"
              >
                <p className="text-3xl lg:text-4xl font-bold text-[#0D1B2A] mb-2">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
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
                className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-[#0F6E56]/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-[#0F6E56]" />
                </div>
                <h3 className="text-lg font-semibold text-[#0D1B2A] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-[#1E3A5F] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h2 className="text-2xl lg:text-3xl font-bold text-white">
              Vous êtes constructeur OEM ou investisseur ?
            </h2>
            <p className="text-[#9ABCDE] max-w-2xl mx-auto">
              Rejoignez l&apos;aventure BreathLock et participez à la révolution de la sécurité routière 
              sur deux-roues électriques.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate("contact")}
                className="px-8 py-3 bg-[#0F6E56] text-white font-semibold rounded-lg hover:bg-[#0d5a47] transition-colors"
              >
                Partenariat OEM
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="px-8 py-3 bg-[#185FA5] text-white font-semibold rounded-lg hover:bg-[#14508c] transition-colors"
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
