import { Reveal, SectionTag } from "./ui";

const STATS = [
  { num: "15+", label: "Anos de experiência" },
  { num: "8k",  label: "Clientes satisfeitos" },
  { num: "4.9", label: "Nota média Google"    },
];

export function Sobre() {
  return (
    <section
      id="sobre"
      className="relative py-20 md:py-[130px] px-6 md:px-20 grid md:grid-cols-2 gap-12 md:gap-20 items-center bg-black overflow-hidden"
    >
      {/* Texto decorativo de fundo */}
      <div
        aria-hidden
        className="absolute right-[-60px] top-1/2 -translate-y-1/2 rotate-90 font-['Bebas_Neue'] text-[8rem] text-[#C9A84C]/[0.035] tracking-[10px] pointer-events-none whitespace-nowrap select-none"
      >
        EST. 2008
      </div>

      {/* Coluna de texto */}
      <div className="relative z-10">
        <Reveal>
          <SectionTag>Nossa História</SectionTag>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.4rem,4vw,3.6rem)] font-bold leading-[1.1] mb-6">
            Tradição e{" "}
            <em className="italic text-[#C9A84C]">excelência</em>
            <br />desde 2008
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="font-['Cormorant_Garamond'] text-[1.05rem] font-light text-gray-400 leading-relaxed mb-4">
            Nascemos com uma missão clara: elevar o padrão do cuidado masculino.
            Em mais de 15 anos, construímos uma reputação baseada em qualidade
            impecável e atendimento personalizado.
          </p>
          <p className="font-['Cormorant_Garamond'] text-[1.05rem] font-light text-gray-400 leading-relaxed">
            Nossos barbeiros são artesãos modernos — mestres em técnicas clássicas
            e contemporâneas, sempre atualizados com as últimas tendências.
          </p>
        </Reveal>

        {/* Estatísticas */}
        <Reveal delay={300}>
          <div className="grid grid-cols-3 gap-5 mt-11 pt-11 border-t border-[#C9A84C]/14">
            {STATS.map((s) => (
              <div key={s.num}>
                <div className="font-['Playfair_Display'] text-[2.8rem] font-black text-[#C9A84C] leading-none">
                  {s.num}
                </div>
                <div className="font-['Cormorant_Garamond'] text-[0.78rem] tracking-[2px] uppercase text-gray-400 mt-1.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Coluna visual / placeholder de imagem */}
      <Reveal delay={200}>
        <div className="relative">
          <div className="w-full aspect-[3/4] relative overflow-hidden bg-[#1A1A1A]">
            {/* Borda interna decorativa */}
            <div className="absolute inset-5 border border-[#C9A84C]/18 z-10" />

            {/* Conteúdo placeholder — substitua por <img> quando tiver a foto */}
            <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] flex items-center justify-center flex-col gap-3.5">
              {/* Ícone de barbearia decorativo */}
              <svg width="70" height="140" viewBox="0 0 100 200" fill="none" className="opacity-18">
                <path d="M42 0 C42 0 20 40 20 100 C20 160 42 200 42 200 L58 200 C58 200 80 160 80 100 C80 40 58 0 58 0 Z" stroke="white" strokeWidth="2" fill="none"/>
                <path d="M42 0 C42 0 20 40 20 100" stroke="#c9a84c" strokeWidth="14" strokeLinecap="round"/>
                <path d="M58 0 C58 0 80 40 80 100" stroke="#c9a84c" strokeWidth="14" strokeLinecap="round"/>
                <path d="M20 100 C20 160 42 200 42 200" stroke="white" strokeWidth="14" strokeLinecap="round"/>
                <path d="M80 100 C80 160 58 200 58 200" stroke="white" strokeWidth="14" strokeLinecap="round"/>
              </svg>
              <p className="font-['Bebas_Neue'] tracking-[4px] text-[0.7rem] text-[#C9A84C]/35">
                NAVALHA & ESTILO
              </p>
            </div>
          </div>

          {/* Quadrados decorativos posicionados atrás */}
          <div className="absolute -bottom-7 -left-7 w-[170px] h-[170px] border-2 border-[#C9A84C] -z-10 hidden md:block" />
          <div className="absolute -top-5 -right-5 w-[90px] h-[90px] bg-[#C9A84C]/6 -z-10" />
        </div>
      </Reveal>
    </section>
  );
}