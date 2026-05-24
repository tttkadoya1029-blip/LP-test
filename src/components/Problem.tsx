const problems = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '英語字幕がないと理解できない',
    desc: '音は聞こえているのに意味として入ってこない。字幕なしではほぼ何も分からない。',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '単語は知っているのに聞き取れない',
    desc: 'テキストで見れば分かる単語でも、実際に話されると全く違う音に聞こえる。',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'TOEICのPart 3・4で置いていかれる',
    desc: '選択肢を読んでいる間に音声が終わってしまう。速さについていけない。',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: '毎日長時間の勉強が続かない',
    desc: '仕事後に1時間勉強する気力はない。続けられるメソッドが見つからない。',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-bold rounded-full mb-4">
            こんな悩み、ありませんか？
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
            「英語の勉強はしている、<br className="sm:hidden" />でも聞き取れない」
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            それはあなたのせいではありません。日本の英語教育が「音声変化」を教えてこなかっただけです。
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {problems.map((p, i) => (
            <div
              key={i}
              className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-red-50 text-red-400 rounded-xl flex items-center justify-center">
                {p.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl text-center text-white">
          <p className="text-lg font-bold">
            解決策は「もっと勉強する」ではなく、<br className="sm:hidden" />
            <span className="text-yellow-300">「正しい音の聞き方」</span>を知ることです。
          </p>
        </div>
      </div>
    </section>
  )
}
