"use client";

import { motion } from "framer-motion";
import Container from "@/components/Container";

const stats = [
  {
    number: "+500",
    title: "شركة",
  },
  {
    number: "98%",
    title: "رضا العملاء",
  },
  {
    number: "24/7",
    title: "دعم فني",
  },
  {
    number: "+10K",
    title: "مستخدم",
  },
];

export default function Stats() {
  return (
    <section className="py-20">

      <Container>

        <div className="grid gap-8 md:grid-cols-4">

          {stats.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity:0,y:40 }}
              whileInView={{ opacity:1,y:0 }}
              transition={{ delay:index*.15 }}
              viewport={{ once:true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center"
            >
              <h3 className="text-5xl font-black text-violet-400">
                {item.number}
              </h3>

              <p className="mt-4 text-zinc-400">
                {item.title}
              </p>

            </motion.div>
          ))}

        </div>

      </Container>

    </section>
  );
}