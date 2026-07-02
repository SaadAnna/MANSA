import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <Container>

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <h3 className="text-2xl font-bold">
            منصة
          </h3>

          <p className="text-zinc-500 text-center">
            © 2026 جميع الحقوق محفوظة.
          </p>

        </div>

      </Container>
    </footer>
  );
}