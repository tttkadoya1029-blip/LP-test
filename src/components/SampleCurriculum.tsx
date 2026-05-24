const weeks = [
  {
    week: 'Week 1',
    title: 'リンキング',
    subtitle: '単語と単語がくっつく法則',
    example: '"want to" → "wanna"',
    color: 'border-blue-400 bg-blue-50',
    numColor: 'bg-blue-500',
  },
  {
    week: 'Week 2',
    title: 'リダクション',
    subtitle: '消える音・弱まる音',
    example: '"for" → "fer", "and" → "en"',
    color: 'border-indigo-400 bg-indigo-50',
    numColor: 'bg-indigo-500',
  },
  {
    week: 'Week 3',
    title: 'フラップT',
    subtitle: '"t"が"r"に変わるアメリカ英語',
    example: '"water" → "ウォーラー"',
    color: 'border-sky-400 bg-sky-50',
    numColor: 'bg-sky-500',
  },
  {
    week: 'Week 4',
    title: 'TOEIC会話聞き取り',
    subtitle: 'Part 3・4の攻略法',
    example: 'ビジネス会話パターンを網羅',
    color: 'border-blue-500 bg-blue-50',
    numColor: 'bg-blue-600',
  },
  {
    week: 'Week 5',
    title: '海外YouTube聞き取り',
    subtitle: 'カジュアルな会話・スラング',
    example: 'ネイティブの日常英語に慣れる',
    color: 'border-violet-400 bg-violet-50',
    numColor: 'bg-violet-500',
  },
  {
    week: 'Week 6',
    title: 'ビジネス英語リスニング',
    subtitle: '会議・プレゼン・交渉',
    example: '"Let\'s circle back on that."',
    color: 'border-blue-700 bg-blue-50',
    numColor: 'bg-blue-800',
  },
]

export default function SampleCurriculum() {
  return (
    <section id="curriculum" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-bold rounded-full mb-4">
            サンプルカリキュラム
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
            6週間で変わる、<br className="sm:hidden" />学習ロードマップ
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            基礎の音声変化から実践的な英語まで、段階的にステップアップ。
            毎日10分を続けるだけで確実に聞こえ方が変わります。
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-blue-100 hidden sm:block" />

          <div className="space-y-4">
            {weeks.map((w, i) => (
              <div key={i} className="relative sm:pl-16">
                {/* Circle on timeline */}
                <div className={`hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 ${w.numColor} text-white font-black text-xs rounded-full items-center justify-center shadow-md`}>
                  {i + 1}
                </div>

                <div className={`border-l-4 ${w.color} rounded-r-2xl rounded-l-sm p-5 flex flex-col sm:flex-row sm:items-center gap-3`}>
                  <div className={`sm:hidden inline-flex w-8 h-8 ${w.numColor} text-white font-black text-xs rounded-full items-center justify-center flex-shrink-0`}>
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">{w.week}</span>
                      <h3 className="font-black text-gray-900">{w.title}</h3>
                    </div>
                    <p className="text-gray-500 text-sm">{w.subtitle}</p>
                  </div>
                  <div className="font-mono text-sm text-blue-700 bg-white px-3 py-1.5 rounded-lg border border-blue-100 whitespace-nowrap">
                    {w.example}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 p-5 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl text-center">
          <p className="text-white font-bold mb-3">
            6週間後、あなたの英語は確実に変わっています。
          </p>
          <a
            href="#cta"
            className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black rounded-xl transition-colors"
          >
            今すぐ無料で始める
          </a>
        </div>
      </div>
    </section>
  )
}
