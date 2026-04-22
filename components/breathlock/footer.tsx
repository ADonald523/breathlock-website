export default function Footer() {
  return (
    <footer className="bg-[#0D1B2A] border-t border-[#2A4A6A] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              <span className="text-2xl">🔒</span>
              <span>BreathLock</span>
            </div>
            <p className="text-[#9ABCDE] text-sm mb-4">
              La moto qui refuse de démarrer si tu as bu.
              <br />
              Sécurité · Confiance · Innovation
            </p>
            <p className="text-[#9ABCDE] text-xs">
              Startup inscrite dans France 2030 — Objectif 4
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-[#9ABCDE] hover:text-white transition-colors cursor-pointer">
                  Le produit
                </span>
              </li>
              <li>
                <span className="text-[#9ABCDE] hover:text-white transition-colors cursor-pointer">
                  Comment ça marche
                </span>
              </li>
              <li>
                <span className="text-[#9ABCDE] hover:text-white transition-colors cursor-pointer">
                  L&apos;application
                </span>
              </li>
              <li>
                <span className="text-[#9ABCDE] hover:text-white transition-colors cursor-pointer">
                  Le projet
                </span>
              </li>
              <li>
                <span className="text-[#9ABCDE] hover:text-white transition-colors cursor-pointer">
                  Contact
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-[#9ABCDE]">
              <li>contact@breathlock.fr</li>
              <li>partenaires@breathlock.fr</li>
              <li>invest@breathlock.fr</li>
              <li className="pt-2">Paris, Île-de-France</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#2A4A6A] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-[#185FA5]/20 text-[#00B4D8] text-xs rounded-full">
              France 2030
            </span>
            <span className="px-3 py-1 bg-[#0F6E56]/20 text-[#0F6E56] text-xs rounded-full">
              Made in France
            </span>
          </div>
          <p className="text-[#9ABCDE] text-sm">
            © {new Date().getFullYear()} BreathLock SAS. Tous droits réservés.
          </p>
        </div>

        {/* Tagline */}
        <div className="mt-8 text-center">
          <p className="text-[#485566] text-sm italic">
            &quot;Rouler libre. Rouler vivant.&quot;
          </p>
        </div>
      </div>
    </footer>
  )
}
