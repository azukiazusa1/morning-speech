function App() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Hero Section - Animated Title */}
      <section className="relative min-h-screen flex items-center justify-center gradient-psychedelic animate-gradient">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-center px-4 animate-float">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 glow text-gray-50">
            ランニング
            <br />
            ジャーニー
          </h1>
          <p className="text-2xl md:text-3xl text-gray-50 font-light tracking-wider">
            2025年、新しい挑戦の物語
          </p>
          <div className="mt-8 animate-bounce">
            <svg
              className="w-12 h-12 mx-auto text-gray-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-black via-green-900 to-black">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
            きっかけ
          </h2>
          <div className="bg-black bg-opacity-50 p-8 md:p-12 rounded-3xl neon-border backdrop-blur-sm transform hover:scale-105 transition-transform duration-300">
            <p className="text-2xl md:text-3xl leading-relaxed text-white">
              リモートワークが続く中、
              <br />
              <span className="text-psychedelic-emerald font-bold">
                運動不足
              </span>
              を感じていました。
              <br />
              <br />
              そこで今年、
              <br />
              <span className="text-psychedelic-lime font-bold text-4xl">
                ランニング
              </span>
              <br />
              を始めることにしました。
            </p>
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-black via-emerald-900 to-black wavy-divider">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
            成長の軌跡
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-psychedelic-forest to-psychedelic-emerald p-8 rounded-3xl transform hover:scale-105 transition-transform">
                <p className="text-xl mb-2 text-white opacity-80">スタート</p>
                <p className="text-6xl font-bold text-white">5 km</p>
                <p className="text-lg mt-2 text-white">走るのがやっと...</p>
              </div>
              <div className="flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-psychedelic-lime animate-pulse"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>
              <div className="bg-gradient-to-r from-psychedelic-lime to-psychedelic-mint p-8 rounded-3xl transform hover:scale-105 transition-transform animate-pulse-slow">
                <p className="text-xl mb-2 text-white opacity-80">現在</p>
                <p className="text-6xl font-bold text-white">18 km</p>
                <p className="text-lg mt-2 text-white">快適に走れる!</p>
              </div>
            </div>
            <div className="order-first md:order-last">
              <img
                src="./images/workout-log.png"
                alt="ワークアウトログ"
                className="rounded-3xl shadow-2xl neon-border transform hover:scale-105 transition-transform w-64 mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-black via-lime-900 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-gradient glow text-center">
            感じた変化
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-gradient-to-br from-psychedelic-forest to-psychedelic-emerald p-8 rounded-3xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 cursor-pointer">
              <div className="text-6xl mb-4">☀️</div>
              <h3 className="text-2xl font-bold mb-4 text-white">朝の活力</h3>
              <p className="text-lg text-white opacity-90">
                朝走ると1日が気持ちいい!
                <br />
                生産性が劇的に向上しました
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-gradient-to-br from-psychedelic-emerald to-psychedelic-lime p-8 rounded-3xl transform hover:scale-110 hover:-rotate-3 transition-all duration-300 cursor-pointer">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold mb-4 text-white">食欲増進</h3>
              <p className="text-lg text-white opacity-90">
                お腹がすくようになり、
                <br />
                食事がさらに美味しく!
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-gradient-to-br from-psychedelic-mint to-psychedelic-yellowgreen p-8 rounded-3xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 cursor-pointer">
              <div className="text-6xl mb-4">❤️</div>
              <h3 className="text-2xl font-bold mb-4 text-white">体力向上</h3>
              <p className="text-lg text-white opacity-90">
                心肺機能が明らかに向上!
                <br />
                階段も楽々です
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Heart Rate Improvement Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-black via-emerald-900 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
            心肺機能の向上
          </h2>
          <div className="bg-black bg-opacity-50 p-8 rounded-3xl neon-border backdrop-blur-sm flex flex-col items-center">
            <img
              src="./images/heart-rate-improvement.png"
              alt="心拍数の改善"
              className="w-64 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform"
            />
            <p className="text-xl mt-8 text-center text-white">
              データが証明する確かな成長
            </p>
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-black via-green-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
            次の目標
          </h2>
          <div className="bg-gradient-to-r from-psychedelic-forest via-psychedelic-emerald to-psychedelic-lime p-12 md:p-16 rounded-3xl transform hover:scale-105 transition-transform animate-pulse-slow">
            <div className="text-8xl mb-6">🏃‍♂️</div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              マラソン大会
              <br />
              に参加する!
            </h3>
            <p className="text-xl text-white opacity-90">
              フルマラソン完走を目指して
              <br />
              トレーニングを続けます
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Footer - Question */}
      <section className="relative py-32 px-4 gradient-psychedelic animate-gradient">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white glow">
            ご質問
          </h2>
          <div className="bg-black bg-opacity-60 p-12 md:p-16 rounded-3xl backdrop-blur-lg neon-border">
            <div className="text-7xl mb-8">❄️🧥</div>
            <p className="text-3xl md:text-4xl font-bold text-white mb-6">
              冬のランニングに
              <br />
              おすすめのウェアやギアは
              <br />
              ありますか?
            </p>
            <p className="text-xl text-white opacity-80">
              寒さ対策のアドバイスをいただけると嬉しいです!
            </p>
          </div>

          <div className="mt-16">
            <p className="text-2xl text-white opacity-90">
              ご清聴ありがとうございました
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
