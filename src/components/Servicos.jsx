import { useState } from "react";
import { Reveal, SectionTag } from "./ui";
import { SERVICES } from "../data";

function ServiceCard({ s, i }) {
  const [hover, setHover] = useState(false);

  return (
    <Reveal delay={i * 80}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className={`p-11 relative overflow-hidden transition-colors duration-350 cursor-default h-full ${
          hover ? "bg-[#0D0D0D]" : "bg-black"
        }`}
      >
        {/* Barra dourada inferior (aparece no hover) */}
        <div
          className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C9A84C] transition-transform duration-400 origin-left ${
            hover ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <div 
          className={`font-['Bebas_Neue'] text-[4.5rem] leading-none mb-5 transition-colors duration-400 ${
            hover ? "text-[#C9A84C]/15" : "text-[#C9A84C]/7"
          }`}
        >
          {s.num}
        </div>

        <div className="font-['Playfair_Display'] text-[1.4rem] font-bold mb-2.5">
          {s.name}
        </div>

        <div className="font-['Cormorant_Garamond'] text-[0.95rem] text-gray-400 leading-relaxed mb-6">
          {s.desc}
        </div>

        <div className="font-['Bebas_Neue'] text-[1.5rem] text-[#C9A84C] tracking-[2px]">
          {s.price}{" "}
          <span className="font-['Cormorant_Garamond'] text-[0.88rem] text-gray-400 tracking-normal">
            / {s.dur}
          </span>
        </div>
      </div>
    </Reveal>
  );
}

export function Servicos() {
  return (
    <section id="servicos" className="relative py-20 md:py-[130px] px-6 md:px-20 bg-[#1A1A1A]">
      {/* Cabeçalho da seção */}
      <div className="flex flex-wrap justify-between items-end gap-6 mb-18 md:mb-[72px]">
        <div>
          <Reveal>
            <SectionTag>O que oferecemos</SectionTag>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-['Playfair_Display'] text-[clamp(2.4rem,4vw,3.6rem)] font-bold leading-[1.1]">
              Nossos <em className="italic text-[#C9A84C]">serviços</em>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <a
            href="#agendamento"
            className="text-gray-400 font-['Cormorant_Garamond'] text-[1rem] no-underline flex items-center gap-2.5 transition-colors duration-300 hover:text-[#C9A84C] group"
          >
            <span className="inline-block w-10 h-px bg-current" />
            Ver todos
          </a>
        </Reveal>
      </div>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.num} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}