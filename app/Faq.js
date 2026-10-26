import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.";

// Substitua pelas perguntas e respostas reais.
const faqs = [
  { q: LOREM, a: LOREM },
  { q: LOREM, a: LOREM },
  { q: LOREM, a: LOREM },
  { q: LOREM, a: LOREM },
  { q: LOREM, a: LOREM },
  { q: "Lorem ipsum dolor sit amet", a: LOREM },
];

export default function Faq() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#251F21] text-white">
      <Header />

      <section className="pt-[80px]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-16">
          {/* Cartão */}
          
        <div className="w-full min-w-0 overflow-hidden rounded-xl bg-white shadow-lg">
            <h1 className="bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] sm:px-8 sm:text-3xl">
              Dúvidas frequentes
            </h1>

            <ul className="divide-y divide-gray-100 px-4 py-4 text-[#251F21] sm:px-8 sm:py-6">
              {faqs.map(({ q, a }, i) => (
                <li key={i}>
                  <details className="group py-3" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start gap-3 text-xs font-bold leading-snug marker:content-none [&::-webkit-details-marker]:hidden sm:text-sm">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-4 w-4 shrink-0 -rotate-90 transition-transform group-open:rotate-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                      <span>
                        {i + 1}. {q}
                      </span>
                    </summary>
                    <p className="mt-2 pl-7 text-xs leading-relaxed text-[#251F21]/80 sm:text-sm">
                      {a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>

          {/* Geladeira */}
          <div className="flex justify-center">
            <Image
              src="/geladas-vip.png"
              alt="Geladeira Catskillet - Te leva pro VIP do Big Brother Brasil"
              width={520}
              height={640}
              priority
              className="h-auto w-full max-w-[320px] object-contain sm:max-w-[420px] lg:max-w-[520px]"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}