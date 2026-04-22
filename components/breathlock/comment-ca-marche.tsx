"use client"

import { useEffect, useRef, useState } from "react"
import { AlertTriangle, Wind, Brain, CheckCircle } from "lucide-react"
import DemoSchemaSVG from "./svg/demo-schema-svg"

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

const steps = [
  {
    number: "1",
    title: "Soufflez",
    description: "Le capteur analyse votre souffle en moins de 5 secondes",
    icon: Wind,
    color: "#185FA5",
  },
  {
    number: "2",
    title: "Vérification IA",
    description: "L'algorithme détecte alcool, fatigue et reconnaissance faciale",
    icon: Brain,
    color: "#F39C12",
  },
  {
    number: "3",
    title: "Démarrez",
    description: "Si tout est conforme, la moto démarre. Sinon, démarrage bloqué.",
    icon: CheckCircle,
    color: "#0F6E56",
  },
]

export default function CommentCaMarche() {
  const headerAnim = useScrollAnimation()
  const schemaAnim = useScrollAnimation()
  const stepsAnim = useScrollAnimation()
  const warningAnim = useScrollAnimation()
  const summaryAnim = useScrollAnimation()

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
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Comment ça marche</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Un processus simple et rapide en 3 étapes pour garantir votre sécurité 
            et celle des autres usagers de la route.
          </p>
        </div>
      </section>

      {/* 3 Steps Section */}
      <section 
        ref={stepsAnim.ref}
        className="py-16 bg-[#F1F5F9]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl p-8 relative text-center shadow-lg transition-all duration-700 ${
                  stepsAnim.isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Step Number */}
                <div 
                  className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: step.color }}
                >
                  {step.number}
                </div>
                
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 mt-4"
                  style={{ backgroundColor: `${step.color}15` }}
                >
                  <step.icon className="w-8 h-8" style={{ color: step.color }} />
                </div>
                
                <h3 className="text-xl font-bold text-[#0D1B2A] mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M9 18L15 12L9 6" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Schema SVG */}
      <section 
        ref={schemaAnim.ref}
        className={`py-8 lg:py-16 overflow-x-auto transition-all duration-1000 ${
          schemaAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 text-center">
            Schéma de démonstration
          </h2>
          <div className="flex justify-center">
            <DemoSchemaSVG />
          </div>
        </div>
      </section>

      {/* Anti-arrachement warning */}
      <section 
        ref={warningAnim.ref}
        className={`py-16 lg:py-24 transition-all duration-1000 ${
          warningAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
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
      <section 
        ref={summaryAnim.ref}
        className={`py-16 bg-[#1E3A5F] transition-all duration-1000 ${
          summaryAnim.isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
              En résumé
            </h2>
            <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
              <div 
                className={`text-center transition-all duration-700 ${
                  summaryAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "100ms" }}
              >
                <p className="text-4xl lg:text-5xl font-bold text-[#00B4D8]">5 sec</p>
                <p className="text-[#9ABCDE] text-sm mt-1">de souffle</p>
              </div>
              <div 
                className={`text-center transition-all duration-700 ${
                  summaryAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <p className="text-4xl lg:text-5xl font-bold text-[#00B4D8]">3 sec</p>
                <p className="text-[#9ABCDE] text-sm mt-1">d&apos;analyse IA</p>
              </div>
              <div 
                className={`text-center transition-all duration-700 ${
                  summaryAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "300ms" }}
              >
                <p className="text-4xl lg:text-5xl font-bold text-[#0F6E56]">100%</p>
                <p className="text-[#9ABCDE] text-sm mt-1">fiabilité</p>
              </div>
              <div 
                className={`text-center transition-all duration-700 ${
                  summaryAnim.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: "400ms" }}
              >
                <p className="text-4xl lg:text-5xl font-bold text-[#0F6E56]">0</p>
                <p className="text-[#9ABCDE] text-sm mt-1">fraude possible</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
