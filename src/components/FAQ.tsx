import { useState } from 'react'

const faqs = [
  {
    q: '初心者でも大丈夫ですか？',
    a: 'はい、全く問題ありません。中学レベルの英語があれば十分です。すべての動画に日本語解説がついており、英語力より「聞き取り方のルール」を学ぶことに特化しているため、英語初心者の方にも分かりやすく設計されています。',
  },
  {
    q: 'TOEIC対策にも使えますか？',
    a: 'もちろんです。特にPart 3・Part 4のリスニングセクションに直結する内容が豊富です。音声変化を理解することで、TOEICの会話・説明文が格段に聞き取りやすくなります。受講者の多くがTOEICスコアアップを報告しています。',
  },
  {
    q: '1日どれくらい勉強すればいいですか？',
    a: '最低10分でOKです。動画1本が10分以内に設計されています。理想は「動画視聴（10分）＋シャドーイング練習（5分）」の計15分。継続が最も大切なので、まずは毎日10分から始めてみてください。',
  },
  {
    q: 'スマホだけで学習できますか？',
    a: 'はい、スマホだけで完結します。PCは一切不要です。YouTubeアプリがあれば全コンテンツを視聴でき、通勤・移動中・家事の合間など、スキマ時間を活用して学習できます。',
  },
  {
    q: '無料でどこまで見られますか？',
    a: 'チャンネルに投稿されている動画はすべて無料で視聴できます。チャンネル登録をしていただくと新着動画の通知が届くほか、登録者限定の無料コンテンツも順次公開予定です。将来的な有料プランへの移行義務は一切ありません。',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-bold text-gray-900">{q}</span>
        <svg
          className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-bold rounded-full mb-4">
            よくある質問
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
            FAQ
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>

        <div className="mt-10 p-5 bg-blue-50 border border-blue-100 rounded-xl text-center">
          <p className="text-gray-600 text-sm mb-3">他にご質問がある方は、YouTubeのコメント欄でお気軽にどうぞ。</p>
          <a href="#" className="text-blue-600 font-bold text-sm hover:underline">
            チャンネルに質問する →
          </a>
        </div>
      </div>
    </section>
  )
}
