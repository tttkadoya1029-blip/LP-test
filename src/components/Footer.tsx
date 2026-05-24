export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xs">LU</span>
            </div>
            <span className="font-black text-white">
              ListenUp <span className="text-blue-400">English</span>
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <a href="#problem" className="hover:text-white transition-colors">課題</a>
            <a href="#solution" className="hover:text-white transition-colors">解決策</a>
            <a href="#features" className="hover:text-white transition-colors">特徴</a>
            <a href="#curriculum" className="hover:text-white transition-colors">カリキュラム</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          <p className="text-xs text-gray-600">
            © 2024 ListenUp English. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
