const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
      </svg>
    ),
    title: '音声変化トレーニング',
    desc: 'リンキング・リダクション・フラップTなど、ネイティブの発音ルールを体系的に学習。',
    badge: '人気No.1',
    badgeColor: 'bg-yellow-100 text-yellow-700',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    title: 'ディクテーション練習',
    desc: '聞いた英語をそのまま書き取ることで、正確な音の識別力を鍛えます。',
    badge: 'TOEIC対策',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'スロー→ナチュラルスピード',
    desc: 'ゆっくりから始めて段階的にネイティブの速さへ。挫折しない設計。',
    badge: '初心者OK',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
    title: '日本語解説つき',
    desc: '英語が苦手でも安心。なぜそう聞こえるかを日本語でわかりやすく説明。',
    badge: '日本語OK',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: '毎週新しい動画を配信',
    desc: '週1本の新作動画で学習習慣が自然と続く。飽きずに6ヶ月続けられます。',
    badge: '毎週更新',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'スマホだけで完結',
    desc: '通勤中も移動中もOK。PC不要、スマホ1台で全コンテンツにアクセス可能。',
    badge: 'モバイル対応',
    badgeColor: 'bg-sky-100 text-sky-700',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-bold rounded-full mb-4">
            コンテンツの特徴
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
            6つの学習コンテンツ
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            忙しい社会人が無理なく続けられるよう、すべてのコンテンツを10分以内に設計しています。
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                  {f.icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${f.badgeColor}`}>
                  {f.badge}
                </span>
              </div>
              <h3 className="font-black text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
