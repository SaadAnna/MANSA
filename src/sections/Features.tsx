"use client";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Rocket,
  Sparkles,
  BarChart3,
} from "lucide-react";
import Container from "@/components/Container";

const features = [
  {
    icon: Rocket,
    title: "أداء فائق السرعة",
    description:
      "استمتع بسرعة تحميل عالية وتجربة استخدام سلسة لجميع الزوار.",
  },
  {
    icon: ShieldCheck,
    title: "حماية وأمان",
    description:
      "تم تصميم القالب وفق أفضل الممارسات لضمان الأداء والاستقرار.",
  },
  {
    icon: Sparkles,
    title: "تصميم عصري",
    description:
      "واجهة حديثة ومتجاوبة تمنح مشروعك مظهراً احترافياً.",
  },
  {
    icon: BarChart3,
    title: "قابل للتطوير",
    description:
      "هيكل منظم يسهل تعديله وإضافة المزيد من الصفحات والمكونات.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28">
      <Container>

        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold">
            لماذا تختار منصة؟
          </h2>

          <p className="mt-5 text-zinc-400 leading-8">
            صممنا هذا القالب ليمنحك كل الأدوات التي تحتاجها
            لإنشاء موقع احترافي بسرعة وسهولة.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition"
              >
                <div className="inline-flex rounded-2xl bg-violet-600/20 p-4">
                  <Icon className="text-violet-400" size={30} />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-zinc-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}