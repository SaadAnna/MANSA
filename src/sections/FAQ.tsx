"use client";

import Container from "@/components/Container";

const faqs = [
  {
    q: "هل القالب متجاوب؟",
    a: "نعم، يعمل بشكل ممتاز على جميع الأجهزة.",
  },
  {
    q: "هل يمكن تعديل الألوان؟",
    a: "بكل سهولة باستخدام Tailwind CSS.",
  },
  {
    q: "هل يوجد توثيق؟",
    a: "نعم، يأتي مع دليل استخدام كامل.",
  },
];

export default function FAQ() {
  return (
    <section className="py-28">
      <Container>

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            الأسئلة الشائعة
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-6">

          {faqs.map((faq) => (

            <div
              key={faq.q}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-bold">
                {faq.q}
              </h3>

              <p className="mt-4 leading-8 text-zinc-400">
                {faq.a}
              </p>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}