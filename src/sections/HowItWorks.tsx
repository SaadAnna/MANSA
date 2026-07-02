"use client";

import Container from "@/components/Container";

const steps = [
  {
    number: "01",
    title: "اختر القالب",
    text: "ابدأ باستخدام قالب احترافي قابل للتخصيص بالكامل.",
  },
  {
    number: "02",
    title: "عدّل المحتوى",
    text: "قم بتغيير النصوص والصور والألوان بسهولة.",
  },
  {
    number: "03",
    title: "انطلق",
    text: "انشر موقعك خلال دقائق واستمتع بتجربة احترافية.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-28">

      <Container>

        <div className="text-center">

          <h2 className="text-4xl font-bold">
            كيف يعمل؟
          </h2>

          <p className="mt-5 text-zinc-400">
            ثلاث خطوات فقط للبدء.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {steps.map((step) => (

            <div
              key={step.number}
              className="rounded-3xl border border-white/10 bg-white/5 p-8"
            >
              <span className="text-5xl font-black text-violet-500">
                {step.number}
              </span>

              <h3 className="mt-6 text-2xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 leading-8 text-zinc-400">
                {step.text}
              </p>

            </div>

          ))}

        </div>

      </Container>

    </section>
  );
}