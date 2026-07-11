/**
 * Services Section — Revised
 * Squared architectural cards with strong blue top accent
 * Straight horizontal dividers instead of waves
 */
import { useState, useEffect, useRef } from "react";

const services = [
  {
    name: "Pedreiro Profissional",
    description: "Alvenaria, revestimento e acabamento com técnica e precisão em cada detalhe.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    name: "Pintura Residencial",
    description: "Pintura interna e externa com acabamento uniforme e duradouro.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    name: "Reformas Completas",
    description: "Renovação completa de ambientes com planejamento e execução integrada.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m0 0L9.42 6.97m-3.1 3.1a2.12 2.12 0 013 0l5.1 5.1m0 0a2.12 2.12 0 010 3l-5.1 5.1m0 0l-3.1-3.1" />
      </svg>
    ),
  },
  {
    name: "Pequenos Reparos",
    description: "Consertos rápidos e eficientes para resolver problemas do dia a dia.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m0 0L9.42 6.97m-3.1 3.1a2.12 2.12 0 013 0l5.1 5.1m0 0a2.12 2.12 0 010 3l-5.1 5.1m0 0l-3.1-3.1" />
      </svg>
    ),
  },
  {
    name: "Assentamento de Pisos e Azulejos",
    description: "Instalação de revestimentos com nivelamento perfeito e rejuntamento profissional.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    name: "Construção de Muros",
    description: "Erguimento de muros divisórios com segurança e qualidade construtiva.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5c.621 0 1.125-.504 1.125-1.125V2.25c0-.621-.504-1.125-1.125-1.125H9c-.621 0-1.125.504-1.125 1.125v3.375c0 .621.504 1.125 1.125 1.125zm9 0h1.5c.621 0 1.125-.504 1.125-1.125V2.25c0-.621-.504-1.125-1.125-1.125H18c-.621 0-1.125.504-1.125 1.125v3.375c0 .621.504 1.125 1.125 1.125zm-9 9h1.5c.621 0 1.125-.504 1.125-1.125v-3.375c0-.621-.504-1.125-1.125-1.125H9c-.621 0-1.125.504-1.125 1.125v3.375c0 .621.504 1.125 1.125 1.125zm9 0h1.5c.621 0 1.125-.504 1.125-1.125v-3.375c0-.621-.504-1.125-1.125-1.125H18c-.621 0-1.125.504-1.125 1.125v3.375c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    name: "Construção de Calçadas",
    description: "Calçadas niveladas e regulares com acabamento impecável.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125c-.621 0-1.125.504-1.125 1.125v12.75c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    name: "Contrapiso e Reboco",
    description: "Preparação de superfícies com nivelamento e regularização profissional.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
  },
  {
    name: "Alvenaria",
    description: "Elevação de paredes e estruturas com blocos cerâmicos e tijolos de qualidade.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    name: "Manutenção Geral",
    description: "Cuidados preventivos e corretivos para manter seu imóvel sempre em ordem.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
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
      className={`group transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div
        className="bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
        style={{ borderTop: "4px solid #1E3A8A" }}
      >
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center bg-[#1E3A8A]/10 text-[#1E3A8A] transition-colors group-hover:bg-[#1E3A8A] group-hover:text-white">
          {service.icon}
        </div>
        <h3 className="mb-2 text-base font-bold text-[#374151]" style={{ fontFamily: "Montserrat, sans-serif" }}>
          {service.name}
        </h3>
        <p className="text-sm leading-relaxed text-[#6B7280]" style={{ fontFamily: "Open Sans, sans-serif" }}>
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="servicos" className="bg-[#F3F4F6] py-24">
      <div className="container">
        {/* Section header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="h-0.5 w-8 bg-[#1E3A8A]" />
            <span
              className="text-sm font-semibold tracking-widest text-[#1E3A8A] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              O que fazemos
            </span>
            <div className="h-0.5 w-8 bg-[#1E3A8A]" />
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-[#374151] sm:text-4xl">
            Nossos Serviços
          </h2>
          <p className="text-base leading-relaxed text-[#6B7280]"
            style={{ fontFamily: "Open Sans, sans-serif" }}
          >
            Soluções completas para construção, reforma e manutenção. Prazo cumprido, acabamento que impressiona.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.name} service={service} index={i} />
          ))}
        </div>
      </div>

      {/* Architectural divider — straight angled cut */}
      <div className="mt-0">
        <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 50L1440 15V50H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
