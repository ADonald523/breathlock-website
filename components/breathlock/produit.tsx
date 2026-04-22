"use client"

import { Check, User, Users, Clock } from "lucide-react"
import ExplodedViewSVG from "./svg/exploded-view-svg"
import CanConnectionSVG from "./svg/can-connection-svg"

const specs = [
  "Capteur électrochimique précision 0.01 g/L",
  "Temps d'analyse : 3 secondes",
  "Autonomie batterie : 30 jours (USB-C)",
  "Plage de mesure : 0.00 - 2.00 g/L",
  "Température fonctionnement : -10°C à +50°C",
  "Certification CE & NF (en cours)",
  "Connexion Bluetooth BLE 5.0",
  "Caméra infrarouge 640x480px",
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
  return (
    <div>
      {/* Header */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Le produit BreathLock</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Un boîtier compact intégrant capteur de pointe, intelligence artificielle 
            et connectivité native pour une sécurité sans compromis.
          </p>
        </div>
      </section>

      {/* Exploded View SVG */}
      <section className="py-8 lg:py-16 overflow-x-auto">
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
      <section className="py-8 lg:py-16 bg-[#1E3A5F]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Connexion au système véhicule
          </h2>
          <div className="flex justify-center overflow-x-auto">
            <CanConnectionSVG />
          </div>
        </div>
      </section>

      {/* Specs & Anti-fraud */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Specs */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Spécifications techniques</h2>
              <div className="bg-white rounded-xl p-6">
                <ul className="space-y-3">
                  {specs.map((spec, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#0F6E56] flex-shrink-0 mt-0.5" />
                      <span className="text-[#0D1B2A] text-sm">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Anti-fraud */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Anti-fraude 3 couches</h2>
              <div className="space-y-4">
                {antiFraud.map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-2 py-1 bg-[#E63946]/10 text-[#E63946] text-xs font-semibold rounded">
                        {item.layer}
                      </span>
                      <h3 className="font-semibold text-[#0D1B2A]">{item.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-profiles */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0D1B2A] mb-8 text-center">
            Gestion multi-profils
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {profiles.map((profile, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border-t-4"
                style={{ borderTopColor: profile.color }}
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

      {/* Price Badge */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-[#0F6E56] rounded-full">
            <Check className="w-6 h-6 text-white" />
            <span className="text-white font-semibold text-lg">
              Prix inclus dans la moto — Zéro abonnement
            </span>
          </div>
          <p className="mt-6 text-[#9ABCDE] max-w-xl mx-auto">
            BreathLock est intégré directement par le constructeur. Aucun frais supplémentaire, 
            aucun abonnement mensuel. L&apos;application est gratuite à vie.
          </p>
        </div>
      </section>
    </div>
  )
}
