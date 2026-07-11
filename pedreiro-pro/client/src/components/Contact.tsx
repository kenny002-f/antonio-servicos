/**
 * Contact / CTA Section — Revised
 * Azul Construção dominant; WhatsApp green only as icon accent
 * Squared cards, no rounded glassy effects
 */
export default function Contact() {
  return (
    <section id="contato" className="relative py-24 overflow-hidden">
      {/* Background image with blue-dominant overlay */}
      <div className="absolute inset-0">
        <img
          src="/manus-storage/contact-bg_9b5a7a33.jpg"
          alt="Construção residencial ao entardecer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/90 via-[#1E3A8A]/85 to-[#0F172A]/90" />
      </div>

      <div className="relative z-10 container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="h-0.5 w-8 bg-[#93C5FD]" />
            <span
              className="text-sm font-semibold tracking-widest text-[#93C5FD] uppercase"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Fale comigo
            </span>
            <div className="h-0.5 w-8 bg-[#93C5FD]" />
          </div>
          <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
            Pronto para transformar seu projeto em realidade?
          </h2>
          <p className="mb-10 text-lg leading-relaxed text-white/80"
            style={{ fontFamily: "Open Sans, sans-serif" }}
          >
            Orçamento sem compromisso. Atendimento rápido e direto pelo WhatsApp.
          </p>

          {/* Contact info — squared cards with blue-tinted bg */}
          <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="bg-white/10 p-5 border border-white/10">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center bg-[#1E3A8A]/50">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <h4 className="text-sm font-bold text-white mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Telefone
              </h4>
              <p className="text-sm text-white/70" style={{ fontFamily: "Open Sans, sans-serif" }}>
                (35) 99721 - 5445
              </p>
            </div>

            <div className="bg-white/10 p-5 border border-white/10">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center">
                <svg className="h-6 w-6 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h4 className="text-sm font-bold text-white mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                WhatsApp
              </h4>
              <p className="text-sm text-white/70" style={{ fontFamily: "Open Sans, sans-serif" }}>
                (35) 9721 - 5445
              </p>
            </div>

            <div className="bg-white/10 p-5 border border-white/10">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center bg-[#1E3A8A]/50">
                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <h4 className="text-sm font-bold text-white mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Localização
              </h4>
              <p className="text-sm text-white/70" style={{ fontFamily: "Open Sans, sans-serif" }}>
                Atendimento em toda a Alfenas
              </p>
            </div>
          </div>

          {/* Big CTA button — Azul Construção dominant */}
          <a
            href="https://wa.me/553597215445?text=Desejo%20fazer%20um%20or%C3%A7amento!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-sm bg-[#1E3A8A] px-10 py-5 text-lg font-bold text-white shadow-lg shadow-[#1E3A8A]/30 transition-all duration-200 hover:bg-[#1E2D6A] hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="#25D366" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Contratar Serviço
          </a>

          <p className="mt-6 text-sm text-white/50" style={{ fontFamily: "Open Sans, sans-serif" }}>
            Resposta em até 2 horas • Orçamento sem compromisso
          </p>
        </div>
      </div>
    </section>
  );
}
