const solutions = [
  {
    number: '01',
    title: '1日10分',
    desc: '通勤・昼休み・就寝前の10分でOK。無理なく続けられる設計です。',
    color: 'from-blue-500 to-blue-700',
  },
  {
    number: '02',
    title: '日本人が苦手な音声変化に特化',
    desc: 'リンキング・リダクション・フラップTなど、聞き取れない原因を根本から解決。',
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    number: '03',
    title: 'シャドーイング前に「聞こえない原因」を解説',
    desc: 'まずルールを知ってから練習するから、効率が3倍以上違います。',
    color: 'from-blue-600 to-indigo-700',
  },
  {
    number: '04',
    title: 'TOEIC・海外ドラマ・ビジネスに応用可能',
    desc: '学んだ音声変化の法則はあらゆる英語に応用できます。',
    color: 'from-sky-500 to-blue-700',
  },
]

export default function Solution() {
  return (
    <section id="solution" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-bold rounded-full mb-4">
            ListenUp Englishのアプローチ
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
            なぜ10分で英語の<br className="sm:hidden" />聞こえ方が変わるのか
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            英語が聞き取れない最大の理由は「音声変化のルール」を知らないこと。
            これを先に学べば、練習効率が劇的に上がります。
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {solutions.map((s) => (
            <div
              key={s.number}
              className="relative p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg transition-all group overflow-hidden"
            >
              <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${s.color} opacity-10 rounded-full group-hover:opacity-20 transition-opacity`} />
              <div className={`inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br ${s.color} text-white font-black text-sm rounded-xl mb-4`}>
                {s.number}
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          <div className="p-5 bg-red-50 border border-red-100 rounded-xl">
            <div className="text-red-500 font-bold text-sm mb-2">❌ 従来の学習法</div>
            <p className="text-gray-700 text-sm">教科書の発音をひたすら練習 → 実際の英語に適用できない</p>
          </div>
          <div className="p-5 bg-green-50 border border-green-100 rounded-xl">
            <div className="text-green-600 font-bold text-sm mb-2">✅ ListenUp方式</div>
            <p className="text-gray-700 text-sm">音声変化のルールを先に理解 → 自然な英語がそのまま聞き取れる</p>
          </div>
        </div>
      </div>
    </section>
  )
}
