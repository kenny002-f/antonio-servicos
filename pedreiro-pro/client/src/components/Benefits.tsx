/**
 * Benefits Section — Revised
 * Squared cards with blue accents, tighter assertive copy
 */
import { useState, useEffect, useRef } from "react";

const benefits = [
  {
    text: "Serviço bem executado",
    description: "Cada etapa com técnica e atenção aos detalhes. Sem improvisos.",
  },
  {
    text: "Orçamento rápido",
    description: "Resposta em até 2 horas. Orçamento claro, sem surpresas.",
  },
  {
    text: "Atendimento direto",
    description: "Você fala direto com o profissional. Sem intermediários.",
  },
  {
    text: "Materiais de qualidade",
    description: "Materiais selecionados para garantir durabilidade e acabamento.",
  },
  {
    text: "Acabamento profissional",
    description: "Resultado que surpreende. Limpo, detalhado, no prazo.",
  },
];

function BenefitCard({ benefit, index }: { benefit: (typeof benefits)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
    <div
      ref={ref}
      className={`flex items-start gap-4 bg-white p-5 shadow-sm transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 80}ms`, borderLeft: "4px solid #1E3A8A" }}
    >
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-[#1E3A8A]">
        <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <h4 className="text-base font-bold text-[#374151]" style={{ fontFamily: "Montserrat, sans-serif" }}>
          {benefit.text}
        </h4>
        <p className="text-sm text-[#6B7280]" style={{ fontFamily: "Open Sans, sans-serif" }}>
          {benefit.description}
        </p>
      </div>
    </div>
  );
}

export default function Benefits() {
  return (
    <section className="bg-[#F3F4F6] py-24">
      <div className="container">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="h-0.5 w-8 bg-[#1E3A8A]" />
            <span
              className="text-sm font-semibold tracking-widest text-[#1E3A8A] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Diferenciais
            </span>
            <div className="h-0.5 w-8 bg-[#1E3A8A]" />
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-[#374151] sm:text-4xl">
            Por que me escolher?
          </h2>
          <p className="text-base leading-relaxed text-[#6B7280]"
            style={{ fontFamily: "Open Sans, sans-serif" }}
          >
            Compromisso com qualidade em cada detalhe. Prazo, acabamento e transparência.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {benefits.map((benefit, i) => (
            <BenefitCard key={benefit.text} benefit={benefit} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
