"use client"

import { History, Bell, Building2, Brain } from "lucide-react"
import AppMockupSVG from "./svg/app-mockup-svg"

const features = [
  {
    icon: History,
    title: "Historique complet",
    description: "Consultez tous vos tests passés avec date, heure et taux d'alcoolémie. Exportez vos données en PDF.",
    color: "#0F6E56",
  },
  {
    icon: Bell,
    title: "Alertes famille",
    description: "Notifications automatiques vers vos proches en cas de test positif. Position GPS partagée.",
    color: "#E63946",
  },
  {
    icon: Building2,
    title: "Gestion de flotte",
    description: "Interface dédiée pour les entreprises. Supervision de tous les véhicules et conducteurs.",
    color: "#185FA5",
  },
  {
    icon: Brain,
    title: "IA prévention",
    description: "Analyse de vos habitudes et conseils personnalisés. Alertes préventives intelligentes.",
    color: "#854F0B",
  },
]

export default function Application() {
  return (
    <div>
      {/* Header */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">L&apos;application BreathLock</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Une application mobile complète pour suivre vos tests, gérer vos profils 
            et protéger vos proches. Gratuite et sans abonnement.
          </p>
        </div>
      </section>

      {/* Features + Mockup Grid */}
      <section className="py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Feature Cards */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border-l-4"
                  style={{ borderLeftColor: feature.color }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${feature.color}15` }}
                    >
                      <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#0D1B2A] mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* App Mockup */}
            <div className="flex justify-center lg:justify-end">
              <AppMockupSVG />
            </div>
          </div>
        </div>
      </section>

      {/* App Store badges placeholder */}
      <section className="py-16 bg-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Bientôt disponible</h2>
          <p className="text-[#9ABCDE] mb-8 max-w-xl mx-auto">
            L&apos;application BreathLock sera disponible gratuitement sur iOS et Android 
            dès le lancement du premier boîtier.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-[#0D1B2A] rounded-xl border border-[#2A4A6A] flex items-center gap-3">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-[#9ABCDE] text-xs">Bientôt sur</p>
                <p className="text-white font-semibold">App Store</p>
              </div>
            </div>
            <div className="px-6 py-3 bg-[#0D1B2A] rounded-xl border border-[#2A4A6A] flex items-center gap-3">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
              </svg>
              <div className="text-left">
                <p className="text-[#9ABCDE] text-xs">Bientôt sur</p>
                <p className="text-white font-semibold">Google Play</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key features summary */}
      <section className="py-16 lg:py-24 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0D1B2A] mb-8 text-center">
            Fonctionnalités clés
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-[#0F6E56] mb-2">100%</div>
              <p className="text-gray-600">Gratuite à vie</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-[#185FA5] mb-2">RGPD</div>
              <p className="text-gray-600">Données protégées</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-[#00B4D8] mb-2">24/7</div>
              <p className="text-gray-600">Support disponible</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
