import { FOOTER_COLS } from "../data";

const SOCIALS = ["IG", "WA", "YT", "FB"];

export function Footer() {
  return (
    <footer className="bg-[#050403] py-12 md:py-[72px] px-6 md:px-20 border-t border-[#C9A84C]/10">
      {/* Parte superior: brand + colunas de links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 md:gap-14 mb-12 pb-12 border-b border-[#C9A84C]/7">
        {/* Brand */}
        <div>
          <a
            href="#"
            className="font-['Bebas_Neue'] text-[1.9rem] tracking-[4px] text-[#C9A84C] no-underline block mb-5"
          >
            Navalha<span className="text-[#F5E6D3]">&</span>Estilo
          </a>
          <p className="font-['Cormorant_Garamond'] text-[0.95rem] text-gray-400 leading-relaxed max-w-[260px]">
            Mais de 15 anos elevando o padrão do cuidado masculino. Tradição, qualidade e sofisticação.
          </p>
        </div>

        {/* Colunas de links */}
        {FOOTER_COLS.map((col) => (
          <div key={col.title}>
            <div className="font-['Bebas_Neue'] tracking-[4px] text-[0.78rem] text-[#C9A84C] mb-5">
              {col.title}
            </div>
            <ul className="list-none">
              {col.links.map((l) => (
                <li key={l} className="mb-2.5">
                  <a
                    href="#"
                    className="font-['Cormorant_Garamond'] text-[0.95rem] text-gray-400 no-underline transition-colors duration-300 hover:text-[#C9A84C]"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Parte inferior: copyright + redes sociais */}
      <div className="flex flex-wrap justify-between items-center gap-5">
        <p className="font-['Cormorant_Garamond'] text-[0.8rem] text-[#D5C9B4]/28 tracking-[1px]">
          © {new Date().getFullYear()} Navalha & Estilo. Todos os direitos reservados.
        </p>

        <div className="flex gap-3.5">
          {SOCIALS.map((s) => (
            <a
              key={s}
              href="#"
              className="w-10 h-10 border border-[#C9A84C]/20 flex items-center justify-center text-gray-400 no-underline font-['Bebas_Neue'] text-[0.78rem] transition-all duration-300 hover:border-[#C9A84C] hover:text-[#C9A84C]"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}