/**
 * Collection Section — Gallery
 * Design: "Confiça & Solidez" — squared cards, brand blue accents, architectural feel
 * Displays all project images in a responsive grid
 */
import { useState, useEffect, useRef } from "react";

const gallery = [
  {
    src: "/manus-storage/obra3_fe2e382f.jpeg",
    label: "Antes",
    alt: "Antes — obra em andamento com infraestrutura exposta",
  },
  {
    src: "/manus-storage/obra2_53fbf7c8.jpeg",
    label: "Depois",
    alt: "Depois — obra concluída com acabamento profissional",
  },
  {
    src: "/manus-storage/obra1_5b6d7921.jpeg",
    label: "Contrapiso",
    alt: "Contrapiso — acabamento de piso em obra residencial",
  },
  {
    src: "/manus-storage/obra4_502f26a9.jpeg",
    label: "Pintura",
    alt: "Pintura — acabamento de parede residencial",
  },
  {
    src: "/manus-storage/obra5_62ee00e8.jpeg",
    label: "Estrutura de Madeira",
    alt: "Estrutura de Madeira — depósito e organização de materiais",
  },
  {
    src: "/manus-storage/obra6_c0c98ba8.jpeg",
    label: "Piso Cerâmico",
    alt: "Piso Cerâmico — assentamento de revestimento",
  },
  {
    src: "/manus-storage/obra7_54f151f1.jpeg",
    label: "Calçada e Meio-fio",
    alt: "Calçada e Meio-fio — construção de calçada e sarjeta",
  },
];

export default function Collection() {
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
    <section id="colecao" className="bg-white py-24">
      <div className="container">
        {/* Section header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="h-0.5 w-8 bg-[#1E3A8A]" />
            <span
              className="text-sm font-semibold tracking-widest text-[#1E3A8A] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Coleção
            </span>
            <div className="h-0.5 w-8 bg-[#1E3A8A]" />
          </div>
          <h2
            className="mb-4 text-3xl font-extrabold text-[#374151] sm:text-4xl"
          >
            Nossos Trabalhos
          </h2>
          <p className="text-base leading-relaxed text-[#6B7280]"
            style={{ fontFamily: "Open Sans, sans-serif" }}
          >
            Resultado real dos nossos trabalhos. Qualidade que se vê com os próprios olhos.
          </p>
        </div>

        {/* Gallery grid */}
        <div
          ref={ref}
          className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {gallery.map((item, i) => (
            <div key={item.src} className="group">
              <div
                className="relative overflow-hidden"
                style={{
                  borderTop: item.label === "Antes"
                    ? "4px solid #1E3A8A"
                    : item.label === "Depois"
                    ? "4px solid #22c55e"
                    : "4px solid #1E3A8A",
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Label */}
                <div
                  className="absolute top-4 left-4 px-4 py-1.5 text-xs font-bold text-white uppercase tracking-wider"
                  style={{
                    fontFamily: "Montserrat, sans-serif",
                    backgroundColor: item.label === "Antes"
                      ? "#1E3A8A"
                      : item.label === "Depois"
                      ? "#22c55e"
                      : "#1E3A8A",
                  }}
                >
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
