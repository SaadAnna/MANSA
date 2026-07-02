"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-44 pb-32">

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-1/2 top-20 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />

        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[120px]" />

        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      </div>

      <div className="container">

        <div className="mx-auto max-w-5xl text-center">

          <motion.div
            initial={{ opacity:0,y:20 }}
            animate={{ opacity:1,y:0 }}
            transition={{ duration:.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm text-violet-300"
          >
            🚀 قالب عربي احترافي مبني باستخدام Next.js
          </motion.div>

          <motion.h1
            initial={{ opacity:0,y:40 }}
            animate={{ opacity:1,y:0 }}
            transition={{ delay:.2 }}
            className="mt-10 text-6xl font-black leading-tight md:text-8xl"
          >
            أنشئ حضورك
            <br />

            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent">
              الرقمي
            </span>

            <br />

            بطريقة احترافية
          </motion.h1>

          <motion.p
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:.5 }}
            className="mx-auto mt-8 max-w-2xl text-xl leading-9 text-zinc-400"
          >
            قالب عربي حديث يساعد الشركات ورواد الأعمال
            على إنشاء صفحات هبوط احترافية بسرعة،
            مع تصميم عصري وتجربة مستخدم مميزة.
          </motion.p>

          <motion.div
            initial={{ opacity:0,y:20 }}
            animate={{ opacity:1,y:0 }}
            transition={{ delay:.7 }}
            className="mt-12 flex flex-wrap justify-center gap-5"
          >
            <button className="rounded-xl bg-violet-600 px-8 py-4 text-lg font-semibold transition hover:scale-105 hover:bg-violet-500">
              ابدأ الآن
            </button>

            <button className="rounded-xl border border-white/10 px-8 py-4 text-lg transition hover:bg-white/5">
              استكشف المميزات
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:1 }}
            className="mt-16 flex flex-wrap justify-center gap-10"
          >

            <div>
              <h3 className="text-4xl font-black text-violet-400">
                +500
              </h3>

              <p className="mt-2 text-zinc-500">
                شركة
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-violet-400">
                98%
              </h3>

              <p className="mt-2 text-zinc-500">
                رضا العملاء
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-violet-400">
                +10K
              </h3>

              <p className="mt-2 text-zinc-500">
                مستخدم
              </p>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}