const items = [
  {
    before: '音は聞こえるが意味が取れない',
    after: '英語のかたまりで理解できる',
  },
  {
    before: 'TOEIC音声が速すぎてついていけない',
    after: '聞き取るポイントが分かり余裕ができる',
  },
  {
    before: '勉強が続かず三日坊主になってしまう',
    after: '10分動画で無理なく習慣化できる',
  },
]

export default function BeforeAfter() {
  return (
    <section className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-sm font-bold rounded-full mb-4">
            Before / After
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
            始める前と後で、<br className="sm:hidden" />こんなに変わる
          </h2>
        </div>

        <div className="space-y-5">
          {items.map((item, i) => (
            <div key={i} className="grid sm:grid-cols-2 gap-3 sm:gap-0">
              {/* Before */}
              <div className="flex items-center gap-4 p-5 bg-white border border-red-100 rounded-2xl sm:rounded-r-none sm:rounded-l-2xl">
                <div className="flex-shrink-0 w-10 h-10 bg-red-100 text-red-500 rounded-full flex items-center justify-center font-black text-sm">
                  前
                </div>
                <p className="text-gray-700 font-medium">{item.before}</p>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex items-center justify-center absolute left-1/2 -translate-x-1/2 z-10">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* After */}
              <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl sm:rounded-l-none sm:rounded-r-2xl">
                <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-black text-sm">
                  後
                </div>
                <p className="text-gray-800 font-bold">{item.after}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { num: '12,000+', label: '登録者数' },
            { num: '98%', label: '継続率（30日）' },
            { num: '6週間', label: '平均で変化を実感' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-4xl font-black text-blue-700">{stat.num}</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
