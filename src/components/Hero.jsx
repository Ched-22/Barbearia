import { useState, useEffect } from "react";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);

  const fadeInClass = (delay) => 
    mounted 
      ? "opacity-100 translate-y-0 transition-all duration-900 ease-out"
      : "opacity-0 translate-y-7 transition-all duration-900 ease-out";
  
  const fadeInStyle = (delay) => ({
    transitionDelay: `${delay}ms`
  });

  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-black">
      {/* Gradiente radial de fundo */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(201,168,76,0.07)_0%,transparent_60%),radial-gradient(ellipse_at_20%_80%,rgba(201,168,76,0.04)_0%,transparent_50%)]" />
      </div>

      {/* Grid de linhas verticais */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent, transparent 99px,
            rgba(201,168,76,0.035) 99px, rgba(201,168,76,0.035) 100px
          )`
        }}
      />

      {/* Conteúdo principal */}
      <div className="relative z-10 px-6 md:px-20 max-w-[820px]">
        <p 
          className={`${fadeInClass(200)} font-['Bebas_Neue'] tracking-[7px] text-[#C9A84C] text-[0.82rem] mb-5`}
          style={fadeInStyle(200)}
        >
          — Barbearia Premium desde 2008 —
        </p>

        <h1 
          className={`${fadeInClass(400)} font-['Playfair_Display'] font-black leading-[0.92] mb-7 text-[clamp(4rem,8vw,7.5rem)]`}
          style={fadeInStyle(400)}
        >
          Arte em<br />
          <em className="italic text-[#C9A84C]">cada corte</em>
        </h1>

        <p 
          className={`${fadeInClass(600)} font-['Cormorant_Garamond'] text-[1.2rem] font-light text-gray-400 leading-relaxed max-w-[460px] mb-11`}
          style={fadeInStyle(600)}
        >
          Onde tradição encontra sofisticação. Experiências únicas de cuidado
          masculino com os melhores profissionais da cidade.
        </p>

        <div 
          className={`${fadeInClass(800)} flex gap-6 items-center flex-wrap`}
          style={fadeInStyle(800)}
        >
          <a
            href="#agendamento"
            className="bg-[#C9A84C] text-black px-[42px] py-[15px] font-['Bebas_Neue'] text-[1.05rem] tracking-[3px] no-underline inline-block transition-all duration-300 hover:bg-[#D4B85C] hover:-translate-y-0.5"
          >
            Agendar Horário
          </a>

          <a
            href="#servicos"
            className="text-gray-400 font-['Cormorant_Garamond'] text-[1rem] tracking-[1px] no-underline flex items-center gap-2.5 transition-colors duration-300 hover:text-[#C9A84C] group"
          >
            <span className="inline-block w-[42px] h-px bg-current" />
            Ver Serviços
          </a>
        </div>
      </div>

      {/* Badge giratória */}
      <div 
        className={`${fadeInClass(1000)} absolute right-8 md:right-20 bottom-20 w-[130px] h-[130px] border border-[#C9A84C]/30 rounded-full flex items-center justify-center animate-[heroBadgeSpin_20s_linear_infinite] hidden md:flex`}
        style={fadeInStyle(1000)}
      >
        <p className="font-['Bebas_Neue'] tracking-[5px] text-[0.52rem] text-[#C9A84C] text-center leading-[1.9]">
          BARBEARIA<br />★<br />PREMIUM<br />★<br />DESDE 2008
        </p>
      </div>

      {/* Hint de scroll */}
      <div 
        className={`${fadeInClass(1200)} absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2`}
        style={fadeInStyle(1200)}
      >
        <span className="font-['Bebas_Neue'] text-[0.62rem] tracking-[4px] text-[#C9A84C]/45">
          Descer
        </span>
        <div 
          className="w-px h-[50px] bg-gradient-to-b from-[#C9A84C] to-transparent animate-[scrollLine_1.6s_ease-in-out_infinite]"
        />
      </div>

      <style>{`
        @keyframes heroBadgeSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes scrollLine {
          0%   { transform: scaleY(0); transform-origin: top;    opacity: 1; }
          50%  { transform: scaleY(1); transform-origin: top;    opacity: 1; }
          51%  { transform: scaleY(1); transform-origin: bottom; opacity: 1; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
      `}</style>
    </section>
  );
}