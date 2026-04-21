import { useState } from "react";
import { Reveal, SectionTag } from "./ui";
import { TEAM } from "../data";

function TeamCard({ m, i }) {
  const [hover, setHover] = useState(false);

  return (
    <Reveal delay={i * 80}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="cursor-default"
      >
        {/* Foto / placeholder */}
        <div className="aspect-[3/4] bg-[#0D0D0D] relative overflow-hidden mb-5">
          {/* Placeholder — substitua o conteúdo interno por <img> quando tiver a foto */}
          <div
            className={`w-full h-full flex items-center justify-center flex-col gap-3 transition-transform duration-500 ${
              hover ? "scale-104" : "scale-100"
            }`}
          >
            <div className="w-[76px] h-[76px] rounded-full border border-[#C9A84C]/30 flex items-center justify-center font-['Playfair_Display'] text-[1.7rem] text-[#C9A84C]">
              {m.initials}
            </div>
            <p className="font-['Bebas_Neue'] tracking-[3px] text-[0.6rem] text-[#C9A84C]/35">
              BARBEIRO
            </p>
          </div>

          {/* Overlay com Instagram (aparece no hover) */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-[#0A0705]/90 to-transparent flex items-end p-5 transition-opacity duration-400 ${
              hover ? "opacity-100" : "opacity-0"
            }`}
          >
            <a
              href="#"
              className="font-['Bebas_Neue'] tracking-[2px] text-[0.8rem] text-[#C9A84C] no-underline hover:text-[#D4B85C] transition-colors"
            >
              {m.ig}
            </a>
          </div>
        </div>

        <div className="font-['Playfair_Display'] text-[1.2rem] font-bold">
          {m.name}
        </div>
        <div className="font-['Bebas_Neue'] text-[0.8rem] tracking-[2px] text-[#C9A84C] mt-1">
          {m.role}
        </div>
      </div>
    </Reveal>
  );
}

export function Equipe() {
  return (
    <section id="equipe" className="py-20 md:py-[130px] px-6 md:px-20 bg-black">
      <div className="text-center mb-18 md:mb-[72px]">
        <Reveal>
          <SectionTag center>Quem cuida de você</SectionTag>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.4rem,4vw,3.6rem)] font-bold leading-[1.1]">
            Nossa <em className="italic text-[#C9A84C]">equipe</em>
          </h2>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {TEAM.map((m, i) => (
          <TeamCard key={m.initials} m={m} i={i} />
        ))}
      </div>
    </section>
  );
}