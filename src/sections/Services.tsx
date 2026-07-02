"use client";

import Container from "@/components/Container";
import { CheckCircle2 } from "lucide-react";

const services = [
  "تصميم صفحات هبوط احترافية",
  "تحسين تجربة المستخدم",
  "أداء وسرعة عالية",
  "تصميم متجاوب مع جميع الأجهزة",
  "سهولة التخصيص والتعديل",
  "دعم كامل للغة العربية",
];

export default function Services() {
  return (
    <section id="services" className="py-28">

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          <div>

            <span className="rounded-full bg-violet-600/20 px-4 py-2 text-violet-300">
              خدماتنا
            </span>

            <h2 className="mt-8 text-5xl font-bold leading-tight">
              كل ما تحتاجه
              <br />
              لإنشاء موقع احترافي
            </h2>

            <p className="mt-6 leading-8 text-zinc-400">
              تم تطوير القالب ليكون سريعاً وسهل الاستخدام،
              مع تصميم حديث يركز على إبراز خدماتك ومنتجاتك.
            </p>

          </div>

          <div className="space-y-5">

            {services.map((service) => (

              <div
                key={service}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <CheckCircle2 className="text-violet-400"/>

                <span>
                  {service}
                </span>

              </div>

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}