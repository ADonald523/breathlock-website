"use client"

import { useState } from "react"
import { MapPin, Mail, Building2, TrendingUp } from "lucide-react"

const profileOptions = [
  { value: "particulier", label: "Particulier" },
  { value: "oem", label: "Constructeur OEM" },
  { value: "concessionnaire", label: "Concessionnaire" },
  { value: "investisseur", label: "Investisseur" },
  { value: "presse", label: "Presse / Média" },
  { value: "gouvernement", label: "Gouvernement / Collectivité" },
  { value: "livraison", label: "Entreprise de livraison" },
]

const contactCards = [
  {
    icon: MapPin,
    title: "Siège social",
    details: ["BreathLock SAS", "Paris, Île-de-France", "France"],
    color: "#185FA5",
  },
  {
    icon: Mail,
    title: "Contact général",
    details: ["contact@breathlock.fr", "Réponse sous 48h"],
    color: "#0F6E56",
  },
  {
    icon: Building2,
    title: "Partenariats OEM",
    details: ["partenaires@breathlock.fr", "Constructeurs & Flottes"],
    color: "#00B4D8",
  },
  {
    icon: TrendingUp,
    title: "Investisseurs",
    details: ["invest@breathlock.fr", "Série A en préparation"],
    color: "#F39C12",
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    profil: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ nom: "", email: "", profil: "", message: "" })
    }, 3000)
  }

  return (
    <div>
      {/* Header */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Contactez-nous</h1>
          <p className="text-[#9ABCDE] max-w-2xl mx-auto text-lg">
            Vous êtes intéressé par BreathLock ? Constructeur, investisseur ou particulier, 
            nous sommes à votre écoute.
          </p>
        </div>
      </section>

      {/* Form & Contact Info */}
      <section className="py-8 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-xl p-8">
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
                      Nom complet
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
                    <label htmlFor="profil" className="block text-sm font-medium text-[#0D1B2A] mb-1">
                      Vous êtes
                    </label>
                    <select
                      id="profil"
                      name="profil"
                      value={formData.profil}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent outline-none transition text-[#0D1B2A] bg-white"
                    >
                      <option value="">Sélectionnez votre profil</option>
                      {profileOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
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
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-[#1E3A5F] rounded-xl p-6 border-l-4"
                  style={{ borderLeftColor: card.color }}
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

              {/* Extra info */}
              <div className="bg-[#0D1B2A] rounded-xl p-6 border border-[#2A4A6A]">
                <h3 className="text-lg font-semibold text-white mb-3">Pourquoi nous contacter ?</h3>
                <ul className="space-y-2 text-[#9ABCDE] text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0F6E56] rounded-full" />
                    Intégrer BreathLock à vos motos électriques
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#185FA5] rounded-full" />
                    Investir dans notre Série A
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#00B4D8] rounded-full" />
                    Devenir distributeur agréé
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

      {/* Map placeholder */}
      <section className="py-16 bg-[#1E3A5F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0D1B2A] rounded-xl p-8 text-center">
            <MapPin className="w-12 h-12 text-[#00B4D8] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Basés en Île-de-France</h3>
            <p className="text-[#9ABCDE] max-w-xl mx-auto">
              Notre équipe est basée en région parisienne, au cœur de l&apos;écosystème 
              tech et mobilité français. Rendez-vous sur demande.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
