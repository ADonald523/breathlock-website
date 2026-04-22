"use client"

import { useState, useEffect, useRef } from "react"
import { Mail, Building2, TrendingUp } from "lucide-react"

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

const contactCards = [
  {
    icon: Mail,
    title: "Contact général",
    details: ["contact@breathlock.fr", "Réponse sous 48h"],
    color: "#0F6E56",
  },
  {
    icon: Building2,
    title: "Partenariats OEM",
    details: ["Constructeurs & Flottes", "Appels d'offres publics"],
    color: "#185FA5",
  },
  {
    icon: TrendingUp,
    title: "Investisseurs",
    details: ["Opportunités d'investissement", "Série A en préparation"],
    color: "#F39C12",
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    entreprise: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const headerAnim = useScrollAnimation()
  const formAnim = useScrollAnimation()
  const cardsAnim = useScrollAnimation()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ nom: "", email: "", entreprise: "", message: "" })
    }, 3000)
  }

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
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Nous contacter</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Partenariats OEM, appels d&apos;offres publics, investisseurs — nous sommes à votre écoute.
          </p>
        </div>
      </section>

      {/* Form & Contact Info */}
      <section className="py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div 
              ref={formAnim.ref}
              className={`bg-white rounded-xl p-8 transition-all duration-1000 ${
                formAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6">Envoyez-nous un message</h2>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#0F6E56]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-[#0F6E56]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[#0D1B2A] mb-2">Message envoyé !</h3>
                  <p className="text-gray-600">Nous vous répondrons dans les meilleurs délais.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-[#0D1B2A] mb-1">
                      Nom
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent outline-none transition text-[#0D1B2A]"
                      placeholder="Jean Dupont"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0D1B2A] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent outline-none transition text-[#0D1B2A]"
                      placeholder="jean@exemple.fr"
                    />
                  </div>

                  <div>
                    <label htmlFor="entreprise" className="block text-sm font-medium text-[#0D1B2A] mb-1">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      id="entreprise"
                      name="entreprise"
                      value={formData.entreprise}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent outline-none transition text-[#0D1B2A]"
                      placeholder="Nom de votre entreprise (optionnel)"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#0D1B2A] mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent outline-none transition resize-none text-[#0D1B2A]"
                      placeholder="Comment pouvons-nous vous aider ?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-[#0F6E56] text-white font-semibold rounded-lg hover:bg-[#0d5a47] transition-colors"
                  >
                    Envoyer
                  </button>
                </form>
              )}
            </div>

            {/* Contact Cards */}
            <div 
              ref={cardsAnim.ref}
              className="space-y-4"
            >
              {contactCards.map((card, index) => (
                <div
                  key={index}
                  className={`bg-[#1E3A5F] rounded-xl p-6 border-l-4 transition-all duration-700 ${
                    cardsAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                  }`}
                  style={{ borderLeftColor: card.color, transitionDelay: `${index * 150}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${card.color}20` }}
                    >
                      <card.icon className="w-6 h-6" style={{ color: card.color }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">{card.title}</h3>
                      {card.details.map((detail, idx) => (
                        <p key={idx} className="text-[#9ABCDE] text-sm">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Email highlight */}
              <div className={`bg-gradient-to-r from-[#0F6E56] to-[#185FA5] rounded-xl p-6 transition-all duration-700 ${
                cardsAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "450ms" }}
              >
                <div className="flex items-center gap-4">
                  <Mail className="w-8 h-8 text-white" />
                  <div>
                    <p className="text-white/80 text-sm">Email principal</p>
                    <p className="text-white font-bold text-xl">contact@breathlock.fr</p>
                  </div>
                </div>
              </div>

              {/* Extra info */}
              <div className={`bg-[#0D1B2A] rounded-xl p-6 border border-[#2A4A6A] transition-all duration-700 ${
                cardsAnim.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "600ms" }}
              >
                <h3 className="text-lg font-semibold text-white mb-3">Pourquoi nous contacter ?</h3>
                <ul className="space-y-2 text-[#9ABCDE] text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0F6E56] rounded-full" />
                    Intégrer BreathLock à vos motos électriques
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#185FA5] rounded-full" />
                    Investir dans notre développement
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#00B4D8] rounded-full" />
                    Participer à des appels d&apos;offres publics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F39C12] rounded-full" />
                    En savoir plus sur notre technologie
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-16 bg-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Prêt à rejoindre l&apos;aventure BreathLock ?
          </h2>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto mb-6">
            Que vous soyez constructeur, investisseur ou partenaire potentiel, 
            nous serions ravis d&apos;échanger avec vous.
          </p>
          <a 
            href="mailto:contact@breathlock.fr"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#0F6E56] text-white font-semibold rounded-lg hover:bg-[#0d5a47] transition-colors"
          >
            <Mail className="w-5 h-5" />
            contact@breathlock.fr
          </a>
        </div>
      </section>
    </div>
  )
}
