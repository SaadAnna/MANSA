"use client";

import { motion } from "framer-motion";
import Container from "@/components/Container";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "أحمد محمد",
    job: "رائد أعمال",
    text: "قالب احترافي وسهل التخصيص، ساعدني على إطلاق موقعي خلال وقت قصير.",
  },
  {
    name: "سارة علي",
    job: "مصممة واجهات",
    text: "أعجبني تنظيم الملفات وجودة التصميم. تجربة رائعة بكل المقاييس.",
  },
  {
    name: "خالد يوسف",
    job: "صاحب شركة",
    text: "تصميم عصري وأداء ممتاز على جميع الأجهزة. أنصح به بشدة.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28">
      <Container>
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            ماذا يقول عملاؤنا؟
          </h2>

          <p className="mt-5 text-zinc-400">
            آراء بعض العملاء الذين استخدموا القالب.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="mt-6 leading-8 text-zinc-300">
                {item.text}
              </p>

              <div className="mt-8">
                <h3 className="font-bold">{item.name}</h3>
                <span className="text-sm text-zinc-500">
                  {item.job}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}