"use client";

import Container from "@/components/Container";
import Button from "@/components/Button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "الأساسية",
    price: "99",
    features: [
      "جميع المميزات الأساسية",
      "دعم لمدة 6 أشهر",
      "تحديثات مجانية",
    ],
  },
  {
    name: "الاحترافية",
    price: "199",
    popular: true,
    features: [
      "جميع المميزات",
      "دعم لمدة سنة",
      "تحديثات مجانية",
      "أولوية في الدعم",
    ],
  },
  {
    name: "المؤسسات",
    price: "299",
    features: [
      "كل المميزات",
      "دعم مخصص",
      "تحديثات مدى الحياة",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28">
      <Container>

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            الأسعار
          </h2>

          <p className="mt-4 text-zinc-400">
            اختر الخطة المناسبة لاحتياجاتك.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (

            <div
              key={plan.name}
              className={`rounded-3xl border p-8 ${
                plan.popular
                  ? "border-violet-500 bg-violet-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >

              {plan.popular && (
                <span className="rounded-full bg-violet-600 px-4 py-2 text-sm">
                  الأكثر طلباً
                </span>
              )}

              <h3 className="mt-6 text-2xl font-bold">
                {plan.name}
              </h3>

              <p className="mt-4 text-5xl font-black">
                {plan.price}
                <span className="text-lg"> ر.س</span>
              </p>

              <div className="mt-8 space-y-4">

                {plan.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check
                      className="text-violet-400"
                      size={18}
                    />

                    <span>{feature}</span>

                  </div>

                ))}

              </div>

              <div className="mt-10">

                <Button>
                  ابدأ الآن
                </Button>

              </div>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}