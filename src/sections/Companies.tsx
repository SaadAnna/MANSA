"use client";

import { motion } from "framer-motion";
import Container from "@/components/Container";

const companies = [
  "شركة ألف",
  "تقنية بلس",
  "رؤية",
  "ابتكار",
  "ديجيتال برو",
];

export default function Companies() {
  return (
    <section className="py-20">

      <Container>

        <motion.p
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          viewport={{ once:true }}
          className="text-center text-zinc-400"
        >
          يثق بنا أكثر من
          <span className="mx-2 font-bold text-white">
            500+
          </span>
          شركة ومؤسسة
        </motion.p>

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-5">

          {companies.map((company)=>(
            <motion.div
              key={company}
              whileHover={{
                scale:1.05,
              }}
              className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              py-5
              text-center
              font-semibold
              text-zinc-300
              backdrop-blur
              "
            >
              {company}
            </motion.div>
          ))}

        </div>

      </Container>

    </section>
  );
}