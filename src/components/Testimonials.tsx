const testimonials = [
  {
    name: '田中 美咲',
    role: '会社員・30代',
    toeic: 'TOEIC 615→730点',
    avatar: 'TM',
    avatarColor: 'from-blue-400 to-blue-600',
    rating: 5,
    text: '音声変化を学ぶ前は、TOEICのPart 3が全く聞き取れませんでした。ListenUpで「リンキング」を学んでから、突然スイッチが入ったように聞こえ始めました。2ヶ月でスコアが115点上がって驚いています！',
  },
  {
    name: '鈴木 健太',
    role: 'エンジニア・20代',
    toeic: '海外YouTube視聴が趣味に',
    avatar: 'SK',
    avatarColor: 'from-indigo-400 to-indigo-600',
    rating: 5,
    text: '仕事後は疲れていて長時間の勉強は無理だと思っていました。でも10分動画なら通勤中にできる。毎日続けたら3週間で海外YouTuberのトークが前より格段に聞き取れるようになりました。',
  },
  {
    name: '伊藤 あかり',
    role: '教育関係・40代',
    toeic: '字幕なしで海外ドラマを楽しめるように',
    avatar: 'IA',
    avatarColor: 'from-sky-400 to-blue-600',
    rating: 5,
    text: '40代で英語を学び直すのは恥ずかしいと思っていましたが、日本語解説が丁寧なので全然難しくありませんでした。「フラップT」を学んでから"water"や"butter"がクリアに聞こえて感動しました！',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-sm font-bold rounded-full mb-4">
            受講者の声
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
            実際に変わった人たちの体験談
          </h2>
          <p className="mt-4 text-gray-500">
            毎日10分の積み重ねが、英語の聞こえ方を根本から変えます。
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <Stars count={t.rating} />
              <blockquote className="mt-4 text-gray-700 text-sm leading-relaxed flex-1">
                "{t.text}"
              </blockquote>
              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                  <div className="text-blue-600 text-xs font-medium mt-0.5">{t.toeic}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
