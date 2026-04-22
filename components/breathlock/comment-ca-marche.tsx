"use client"

import { AlertTriangle } from "lucide-react"
import DemoSchemaSVG from "./svg/demo-schema-svg"

const steps = [
  {
    number: "1",
    title: "Approche du véhicule",
    description: "Le conducteur s'approche de sa moto. Le système se réveille automatiquement par détection de présence Bluetooth.",
  },
  {
    number: "2",
    title: "Reconnaissance faciale IR",
    description: "La caméra infrarouge identifie le conducteur enregistré. Les profils non autorisés sont bloqués immédiatement.",
  },
  {
    number: "3",
    title: "Test de souffle 5 secondes",
    description: "Le conducteur souffle dans l'embout pendant 5 secondes. L'embout 360° s'adapte à toutes les positions.",
  },
  {
    number: "4",
    title: "Analyse IA en 3 secondes",
    description: "La puce Edge AI analyse le souffle en temps réel. Détection de fraude et mesure du taux d'alcool.",
  },
  {
    number: "5",
    title: "Résultat instantané",
    description: "LED verte = démarrage autorisé. LED rouge = blocage + notification SMS à la famille avec position GPS.",
  },
]

export default function CommentCaMarche() {
  return (
    <div>
      {/* Header */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Comment ça marche</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Un processus simple et rapide en 5 étapes pour garantir votre sécurité 
            et celle des autres usagers de la route.
          </p>
        </div>
      </section>

      {/* Demo Schema SVG */}
      <section className="py-8 lg:py-16 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Schéma de démonstration
          </h2>
          <div className="flex justify-center">
            <DemoSchemaSVG />
          </div>
        </div>
      </section>

      {/* Step Cards */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-xl p-6 relative">
                <div className="absolute -top-4 left-6 w-8 h-8 bg-[#185FA5] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{step.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#0D1B2A] mb-2 mt-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anti-arrachement warning */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-900/20 border-2 border-amber-600 rounded-xl p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-amber-500 mb-2">
                  Protection anti-arrachement
                </h3>
                <p className="text-[#9ABCDE]">
                  Toute tentative de manipulation, déconnexion ou arrachement du boîtier BreathLock 
                  déclenche immédiatement une alerte. Le véhicule reste bloqué et une notification 
                  est envoyée au propriétaire ainsi qu&apos;aux contacts d&apos;urgence configurés. 
                  La position GPS est enregistrée et transmise.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-amber-600/20 text-amber-500 text-sm rounded-full">
                    Détection vibration
                  </span>
                  <span className="px-3 py-1 bg-amber-600/20 text-amber-500 text-sm rounded-full">
                    Alerte instantanée
                  </span>
                  <span className="px-3 py-1 bg-amber-600/20 text-amber-500 text-sm rounded-full">
                    GPS tracking
                  </span>
                  <span className="px-3 py-1 bg-amber-600/20 text-amber-500 text-sm rounded-full">
                    Blocage permanent
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick summary */}
      <section className="py-16 bg-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              En résumé
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#00B4D8]">5 sec</p>
                <p className="text-[#9ABCDE] text-sm">de souffle</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#00B4D8]">3 sec</p>
                <p className="text-[#9ABCDE] text-sm">d&apos;analyse</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#00B4D8]">100%</p>
                <p className="text-[#9ABCDE] text-sm">fiabilité</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#00B4D8]">0</p>
                <p className="text-[#9ABCDE] text-sm">fraude possible</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
