export default function Pricing() {
  return (
    <section id="cta" className="py-20 sm:py-28 bg-gradient-to-br from-[#0a1628] via-[#0f2040] to-[#1a3a6e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-sm font-bold rounded-full mb-4">
            今すぐ無料で始められます
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">
            まずは無料から。<br />準備が整ったら次のステップへ。
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Free plan */}
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 flex flex-col">
            <div className="text-blue-200 text-sm font-bold uppercase tracking-wide mb-2">無料プラン</div>
            <div className="text-4xl font-black text-white mb-1">¥0</div>
            <div className="text-blue-300 text-sm mb-6">ずっと無料</div>
            <ul className="space-y-3 mb-8 flex-1">
              {[
                'チャンネル登録でコンテンツ全て無料視聴',
                '毎週配信の新作動画',
                '音声変化トレーニング動画',
                'ディクテーション練習（基礎編）',
                'スマホで完結',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-blue-100 text-sm">
                  <svg className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block text-center px-5 py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black rounded-xl transition-colors"
            >
              無料でチャンネル登録
            </a>
          </div>

          {/* Diagnosis plan */}
          <div className="bg-white/10 backdrop-blur border border-yellow-400/50 rounded-2xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 text-xs font-black px-3 py-1 rounded-bl-xl">
              おすすめ
            </div>
            <div className="text-yellow-300 text-sm font-bold uppercase tracking-wide mb-2">無料リスニング診断</div>
            <div className="text-4xl font-black text-white mb-1">無料</div>
            <div className="text-blue-300 text-sm mb-6">期間限定キャンペーン</div>
            <ul className="space-y-3 mb-8 flex-1">
              {[
                'あなたの弱点を10分で診断',
                '最適な学習プランをご提案',
                '苦手な音声変化を特定',
                'TOEICスコア予測',
                '専用PDFロードマップをプレゼント',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-blue-100 text-sm">
                  <svg className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block text-center px-5 py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black rounded-xl transition-colors"
            >
              無料診断を受ける
            </a>
          </div>

          {/* Premium plan teaser */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col opacity-80">
            <div className="text-gray-400 text-sm font-bold uppercase tracking-wide mb-2">プレミアム（近日公開）</div>
            <div className="text-4xl font-black text-gray-500 mb-1">Coming</div>
            <div className="text-gray-500 text-sm mb-6">2024年内リリース予定</div>
            <ul className="space-y-3 mb-8 flex-1">
              {[
                '1対1のオンラインコーチング',
                '週次フィードバック',
                '発音チェック機能',
                '専用学習アプリ',
                '個別カリキュラム設計',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-500 text-sm">
                  <svg className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14l-4-4 1.41-1.41L11 13.17l6.59-6.59L19 8l-8 8z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <button
              disabled
              className="block w-full text-center px-5 py-3 bg-gray-600 text-gray-400 font-bold rounded-xl cursor-not-allowed"
            >
              準備中
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
