"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Users,
  Wallet,
  ShoppingCart,
} from "lucide-react";

export default function DashboardCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .8 }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="
      mx-auto
      mt-20
      max-w-4xl
      rounded-3xl
      border
      border-white/10
      bg-white/5
      p-8
      backdrop-blur-xl
      shadow-[0_0_80px_rgba(124,58,237,.15)]
      "
    >
      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-2xl font-bold">
            لوحة التحكم
          </h3>

          <p className="mt-2 text-zinc-400">
            متابعة أداء أعمالك بسهولة
          </p>

        </div>

        <div className="rounded-xl bg-violet-600 p-3">

          <ArrowUpRight />

        </div>

      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">

        <div className="rounded-2xl border border-white/10 p-5">

          <Wallet className="text-violet-400"/>

          <h4 className="mt-4 text-zinc-400">
            الإيرادات
          </h4>

          <p className="mt-2 text-3xl font-bold">
            45,820 ر.س
          </p>

          <span className="mt-3 inline-block text-green-400">
            +18%
          </span>

        </div>

        <div className="rounded-2xl border border-white/10 p-5">

          <Users className="text-violet-400"/>

          <h4 className="mt-4 text-zinc-400">
            العملاء
          </h4>

          <p className="mt-2 text-3xl font-bold">
            +1,248
          </p>

        </div>

        <div className="rounded-2xl border border-white/10 p-5">

          <ShoppingCart className="text-violet-400"/>

          <h4 className="mt-4 text-zinc-400">
            الطلبات
          </h4>

          <p className="mt-2 text-3xl font-bold">
            +352
          </p>

        </div>

      </div>

      <div className="mt-10">

        <div className="flex h-56 items-end gap-3">

          <div className="h-20 flex-1 rounded-t-xl bg-violet-700"></div>

          <div className="h-36 flex-1 rounded-t-xl bg-violet-600"></div>

          <div className="h-24 flex-1 rounded-t-xl bg-violet-500"></div>

          <div className="h-44 flex-1 rounded-t-xl bg-violet-400"></div>

          <div className="h-32 flex-1 rounded-t-xl bg-violet-500"></div>

          <div className="h-52 flex-1 rounded-t-xl bg-violet-600"></div>

          <div className="h-40 flex-1 rounded-t-xl bg-violet-700"></div>

        </div>

      </div>

    </motion.div>
  );
}