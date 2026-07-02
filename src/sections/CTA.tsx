import Button from "@/components/Button";
import Container from "@/components/Container";

export default function CTA() {
  return (
    <section className="py-28">
      <Container>

        <div className="rounded-[40px] border border-violet-500/20 bg-violet-500/10 px-8 py-20 text-center">

          <h2 className="text-5xl font-bold">
            جاهز للانطلاق؟
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-zinc-300">
            ابدأ اليوم وأنشئ موقعاً احترافياً يساعدك على عرض خدماتك
            وتنمية أعمالك بكل سهولة.
          </p>

          <div className="mt-10">
            <Button>
              ابدأ الآن
            </Button>
          </div>

        </div>

      </Container>
    </section>
  );
}