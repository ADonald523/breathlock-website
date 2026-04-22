"use client"

import { useState } from "react"
import Navbar from "@/components/breathlock/navbar"
import Accueil from "@/components/breathlock/accueil"
import Produit from "@/components/breathlock/produit"
import CommentCaMarche from "@/components/breathlock/comment-ca-marche"
import Application from "@/components/breathlock/application"
import Projet from "@/components/breathlock/projet"
import Contact from "@/components/breathlock/contact"
import Footer from "@/components/breathlock/footer"

export type PageId = "accueil" | "produit" | "comment-ca-marche" | "application" | "projet" | "contact"

export default function BreathLockSite() {
  const [currentPage, setCurrentPage] = useState<PageId>("accueil")

  const renderPage = () => {
    switch (currentPage) {
      case "accueil":
        return <Accueil onNavigate={setCurrentPage} />
      case "produit":
        return <Produit />
      case "comment-ca-marche":
        return <CommentCaMarche />
      case "application":
        return <Application />
      case "projet":
        return <Projet />
      case "contact":
        return <Contact />
      default:
        return <Accueil onNavigate={setCurrentPage} />
    }
  }

  return (
    <main className="min-h-screen bg-[#0D1B2A] text-[#F1F5F9]">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
      <Footer />
    </main>
  )
}
