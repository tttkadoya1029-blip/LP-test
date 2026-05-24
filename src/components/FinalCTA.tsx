export default function FinalCTA() {
  return (
    <section className="py-24 sm:py-32 bg-gradient-to-br from-[#0a1628] via-[#0f2040] to-[#162d56] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/20 border border-yellow-400/40 rounded-full mb-8">
          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
          <span className="text-yellow-300 text-sm font-medium">今日から始められます</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-6">
          今日から10分、<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-400">
            英語の聞こえ方を変えよう。
          </span>
        </h2>

        <p className="text-blue-200/80 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          チャンネル登録は完全無料。難しい手続きは一切なく、
          今日から毎日10分でリスニング力を変えていけます。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-5 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-lg rounded-xl transition-all hover:scale-105 shadow-xl shadow-yellow-400/20"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            無料でチャンネルを見る
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-5 bg-white/10 hover:bg-white/20 text-white font-bold text-lg rounded-xl border border-white/20 transition-all"
          >
            無料リスニング診断を受ける
          </a>
        </div>

        <p className="mt-8 text-blue-300/60 text-sm">
          クレジットカード不要・登録は30秒・いつでも解約可能
        </p>

        {/* Bottom decoration */}
        <div className="mt-16 flex items-center justify-center gap-8 text-blue-300/40 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            プライバシー保護
          </div>
          <div className="w-px h-4 bg-blue-300/20" />
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
            完全無料
          </div>
          <div className="w-px h-4 bg-blue-300/20" />
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14l-4-4 1.41-1.41L11 13.17l6.59-6.59L19 8l-8 8z" />
            </svg>
            いつでも退会可能
          </div>
        </div>
      </div>
    </section>
  )
}
