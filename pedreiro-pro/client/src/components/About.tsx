/**
 * About Section — Revised
 * Tighter, more assertive copy; squared layout; brand blue accents
 */
import { useState, useEffect, useRef } from "react";

const qualities = [
  {
    title: "Experiência",
    description: "Mais de 8 anos atuando na construção civil com clientes residenciais.",
  },
  {
    title: "Qualidade",
    description: "Compromisso com acabamento impecável em cada projeto.",
  },
  {
    title: "Prazos",
    description: "Cumprimento rigoroso dos prazos acordados com o cliente.",
  },
  {
    title: "Atendimento",
    description: "Comunicação direta com o profissional, sem intermediários.",
  },
  {
    title: "Acabamento",
    description: "Atenção aos detalhes que fazem a diferença no resultado final.",
  },
];

function QualityItem({ item, index }: { item: (typeof qualities)[0]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`flex items-start gap-4 transition-all duration-500 ${
        visible ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center bg-[#1E3A8A]">
        <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <h4 className="text-base font-bold text-[#374151]" style={{ fontFamily: "Montserrat, sans-serif" }}>
          {item.title}
        </h4>
        <p className="text-sm text-[#6B7280]" style={{ fontFamily: "Open Sans, sans-serif" }}>
          {item.description}
        </p>
      </div>
    </li>
  );
}

export default function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sobre" className="bg-white py-24">
      <div className="container">
        <div
          ref={ref}
          className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Image side */}
          <div className="relative">
            <div className="overflow-hidden">
              <img
                src="/manus-storage/about-image_82455cf4.jpg"
                alt="Profissional realizando trabalho de pedreiro com precisão"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Accent badge — squared, brand blue */}
            <div className="absolute -bottom-3 -right-3 bg-[#1E3A8A] px-5 py-3 text-white shadow-lg"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              <span className="text-2xl font-extrabold block leading-none">8+</span>
              <span className="text-xs font-medium text-white/80 leading-tight">anos de experiência</span>
            </div>
          </div>

          {/* Text side */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-0.5 w-8 bg-[#1E3A8A]" />
              <span
                className="text-sm font-semibold tracking-widest text-[#1E3A8A] uppercase"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                Sobre mim
              </span>
            </div>
            <h2 className="mb-6 text-3xl font-extrabold text-[#374151] sm:text-4xl">
              Profissional dedicado à{" "}
              <span className="text-[#1E3A8A]">construção de qualidade</span>
            </h2>
            <p className="mb-8 text-base leading-relaxed text-[#6B7280]"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              Sou um trabalhador autônomo da construção civil, especializado em pedreiro, reformas e manutenção residencial. Trabalho com padrão de construtora: prazo cumprido, acabamento limpo, orçamento transparente e sem improviso.
            </p>

            <ul className="space-y-5">
              {qualities.map((item, i) => (
                <QualityItem key={item.title} item={item} index={i} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
