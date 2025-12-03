import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  sectionVariants,
  containerVariants,
  itemVariants,
} from "./animations/variants";

function AnimatedSection({ children, variant = "fadeInUp" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={sectionVariants[variant]}
      className="will-animate"
    >
      {children}
    </motion.section>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Hero Section - Always visible */}
      <section className="relative min-h-screen flex items-center justify-center gradient-psychedelic animate-gradient">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-center px-4 animate-float">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-block bg-black bg-opacity-50 px-6 py-3 rounded-full backdrop-blur-sm neon-border">
              <p className="text-lg md:text-xl text-psychedelic-lime font-semibold">
                2025/12/04 朝会スピーチ
              </p>
            </div>
          </motion.div>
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
      <AnimatedSection variant="slideInLeft">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-green-900 to-black">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
              きっかけ
            </h2>
            <motion.div
              className="bg-black bg-opacity-50 p-8 md:p-12 rounded-3xl neon-border backdrop-blur-sm transform hover:scale-105 transition-transform duration-300 cursor-pointer"
              whileHover={{ rotate: 1 }}
              whileTap={{ scale: 0.98 }}
            >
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
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Progress Section */}
      <AnimatedSection variant="fadeInUp">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-emerald-900 to-black wavy-divider">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
              成長の軌跡
            </h2>
            <motion.div
              className="grid md:grid-cols-2 gap-8 items-center"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="space-y-8">
                <motion.div
                  variants={itemVariants}
                  className="bg-gradient-to-r from-psychedelic-forest to-psychedelic-emerald p-8 rounded-3xl transform hover:scale-105 transition-transform cursor-pointer"
                  whileTap={{ scale: 0.95 }}
                >
                  <p className="text-xl mb-2 text-white opacity-80">スタート</p>
                  <p className="text-6xl font-bold text-white">5 km</p>
                  <p className="text-lg mt-2 text-white">走るのがやっと...</p>
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  className="flex items-center justify-center"
                >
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
                </motion.div>
                <motion.div
                  variants={itemVariants}
                  className="bg-gradient-to-r from-psychedelic-lime to-psychedelic-mint p-8 rounded-3xl transform hover:scale-105 transition-transform animate-pulse-slow cursor-pointer"
                  whileTap={{ scale: 0.95 }}
                >
                  <p className="text-xl mb-2 text-white opacity-80">現在</p>
                  <p className="text-6xl font-bold text-white">18 km</p>
                  <p className="text-lg mt-2 text-white">快適に走れる!</p>
                </motion.div>
              </div>
              <motion.div
                variants={itemVariants}
                className="order-first md:order-last"
              >
                <img
                  src="./images/workout-log.png"
                  alt="ワークアウトログ"
                  className="rounded-3xl shadow-2xl neon-border transform hover:scale-105 transition-transform w-64 mx-auto"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Benefits Section */}
      <AnimatedSection variant="scaleIn">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-lime-900 to-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-16 text-gradient glow text-center">
              感じた変化
            </h2>
            <motion.div
              className="grid md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Benefit 1 */}
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-psychedelic-forest to-psychedelic-emerald p-8 rounded-3xl cursor-pointer"
                whileHover={{ scale: 1.1, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", damping: 10, stiffness: 300 }}
              >
                <div className="text-6xl mb-4">☀️</div>
                <h3 className="text-2xl font-bold mb-4 text-white">朝の活力</h3>
                <p className="text-lg text-white opacity-90">
                  朝走ると1日が気持ちいい!
                  <br />
                  生産性が劇的に向上しました
                </p>
              </motion.div>

              {/* Benefit 2 */}
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-psychedelic-emerald to-psychedelic-lime p-8 rounded-3xl cursor-pointer"
                whileHover={{ scale: 1.1, rotate: -3 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", damping: 10, stiffness: 300 }}
              >
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-2xl font-bold mb-4 text-white">食欲増進</h3>
                <p className="text-lg text-white opacity-90">
                  お腹がすくようになり、
                  <br />
                  食事がさらに美味しく!
                </p>
              </motion.div>

              {/* Benefit 3 */}
              <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-psychedelic-emerald to-psychedelic-forest p-8 rounded-3xl cursor-pointer"
                whileHover={{ scale: 1.1, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", damping: 10, stiffness: 300 }}
              >
                <div className="text-6xl mb-4">❤️</div>
                <h3 className="text-2xl font-bold mb-4 text-white">体力向上</h3>
                <p className="text-lg text-white opacity-90">
                  心肺機能が明らかに向上!
                  <br />
                  階段も楽々です
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Heart Rate Improvement Section */}
      <AnimatedSection variant="fadeInUp">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-emerald-900 to-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
              心肺機能の向上
            </h2>
            <motion.div
              className="bg-black bg-opacity-50 p-8 rounded-3xl neon-border backdrop-blur-sm flex flex-col items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.img
                src="./images/heart-rate-improvement.png"
                alt="心拍数の改善"
                className="w-64 rounded-2xl shadow-2xl cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              />
              <p className="text-xl mt-8 text-center text-white">
                データが証明する確かな成長
              </p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Goals Section */}
      <AnimatedSection variant="zoomIn">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-green-900 to-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow">
              次の目標
            </h2>
            <motion.div
              className="bg-gradient-to-r from-psychedelic-forest via-psychedelic-emerald to-psychedelic-lime p-12 md:p-16 rounded-3xl animate-pulse-slow cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", damping: 15 }}
            >
              <motion.div
                className="text-8xl mb-6"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                🏃‍♂️
              </motion.div>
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
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Books Section */}
      <AnimatedSection variant="scaleIn">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-forest-900 to-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-16 text-gradient glow text-center">
              影響を受けた本
            </h2>
            <motion.div
              className="grid md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {/* Book 1 */}
              <motion.div
                variants={itemVariants}
                className="bg-black bg-opacity-50 p-6 rounded-3xl neon-border backdrop-blur-sm"
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src="./images/book1.jpg"
                  alt="脳を鍛えるには運動しかない!"
                  className="w-full h-auto object-cover rounded-2xl mb-6 shadow-2xl"
                />
                <p className="text-lg text-white opacity-90">
                  運動は脳にポジティブな影響を及ぼす。
                </p>
              </motion.div>

              {/* Book 2 */}
              <motion.div
                variants={itemVariants}
                className="bg-black bg-opacity-50 p-6 rounded-3xl neon-border backdrop-blur-sm"
                whileHover={{ scale: 1.05, rotate: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src="./images/book2.jpg"
                  alt="BORN TO RUN"
                  className="w-full h-auto object-cover rounded-2xl mb-6 shadow-2xl"
                />
                <p className="text-lg text-white opacity-90">
                  人間の祖先は長距離を走ることで獲物を捉えていた。走るのは人間の本能。
                </p>
              </motion.div>

              {/* Book 3 */}
              <motion.div
                variants={itemVariants}
                className="bg-black bg-opacity-50 p-6 rounded-3xl neon-border backdrop-blur-sm"
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src="./images/book3.jpg"
                  alt="仕事に効く、脳を鍛える、スロージョギング"
                  className="w-full h-auto object-cover rounded-2xl mb-6 shadow-2xl"
                />
                <p className="text-lg text-white opacity-90">
                  スロージョギングが脳を活性化する。ゆっくり走るだけでも効果大。
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Interactive Footer - Question */}
      <AnimatedSection variant="fadeInDown">
        <div className="relative py-32 px-4 gradient-psychedelic animate-gradient">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white glow">
              ご質問
            </h2>
            <motion.div
              className="bg-black bg-opacity-60 p-12 md:p-16 rounded-3xl backdrop-blur-lg neon-border cursor-pointer"
              whileHover={{ scale: 1.02, rotate: 1 }}
              whileTap={{ scale: 0.98 }}
            >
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
            </motion.div>

            <motion.div
              className="mt-16"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-2xl text-white opacity-90">
                ご清聴ありがとうございました
              </p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Self Introduction Section */}
      <AnimatedSection variant="scaleIn">
        <div className="relative py-32 px-4 bg-gradient-to-b from-black via-green-900 to-black">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gradient glow text-center">
              発表者
            </h2>
            <motion.div
              className="bg-black bg-opacity-50 p-8 md:p-12 rounded-3xl neon-border backdrop-blur-sm"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <motion.img
                  src="./images/azukiazusa.jpg"
                  alt="azukiazusaのプロフィール画像"
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-2xl neon-border"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", damping: 10, stiffness: 300 }}
                />
                <div className="text-center md:text-left flex-1">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    azukiazusa
                  </h3>
                  <p className="text-lg md:text-xl text-white opacity-90 leading-relaxed">
                    フロントエンドエンジニア
                    <br />
                    ランニングと技術が好きです
                  </p>
                </div>
              </div>

              {/* Share on X Button */}
              <motion.div
                className="mt-8 flex justify-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <motion.a
                  href="https://twitter.com/intent/tweet?text=ランニングジャーニー%202025年、新しい挑戦の物語&url=https://azukiazusa1.github.io/morning-speech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-psychedelic-emerald to-psychedelic-lime text-white font-bold text-lg md:text-xl px-8 py-4 rounded-full shadow-lg neon-border"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", damping: 10, stiffness: 400 }}
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  Xで共有する
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

export default App;
