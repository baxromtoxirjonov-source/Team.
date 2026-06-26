function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo + tavsif */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                DT
              </div>
              <span className="text-blue-600 font-bold text-lg">DevTeam</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              O'zbekistonning yosh va iqtidorli dasturchilar jamoasi.
            </p>
          </div>

          {/* Kompaniya */}
          <div>
            <h4 className="text-gray-800 font-semibold mb-4">Kompaniya</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Bog'lanish</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Telegram Bot</a></li>
            </ul>
          </div>

          {/* Huquqiy */}
          <div>
            <h4 className="text-gray-800 font-semibold mb-4">Huquqiy</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-800 transition-colors">Xizmat ko'rsatish shartlari</a></li>
              <li><a href="#" className="hover:text-gray-800 transition-colors">Maxfiylik siyosati</a></li>
            </ul>
          </div>

          {/* Ijtimoiy tarmoqlar */}
          <div>
            <h4 className="text-gray-800 font-semibold mb-4">Ijtimoiy tarmoqlar</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-blue-500 hover:border-blue-400 transition-colors"
                aria-label="Telegram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-blue-500 hover:border-blue-400 transition-colors"
                aria-label="Website"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-100">
        <p className="text-center text-sm text-gray-400 py-4">
          © 2026 DevTeam. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  )
}

export default Footer
