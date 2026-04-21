import { useState, useEffect } from "react";

const NAV_LINKS = ["Sobre", "Serviços", "Equipe", "Clientes"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 70);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-[60px] py-5 md:py-6 flex justify-between items-center transition-all duration-400 ${
          scrolled 
            ? "bg-[#0A0705]/97 border-b border-[#C9A84C]/12" 
            : "bg-gradient-to-b from-[#0A0705]/90 to-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="#"
          className="font-['Bebas_Neue'] text-[1.7rem] tracking-[4px] text-[#C9A84C] no-underline"
        >
          Navalha<span className="text-[#F5E6D3]">&</span>Estilo
        </a>

        {/* Links desktop */}
        <ul className="hidden md:flex list-none gap-9 m-0 p-0">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase().replace("ç", "c").replace("ê", "e")}`}
                className="text-[#9E9E9E] no-underline font-['Cormorant_Garamond'] text-[0.95rem] tracking-[2px] uppercase transition-colors duration-300 hover:text-[#C9A84C]"
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#agendamento"
              className="border border-[#C9A84C] px-6 py-[9px] text-[#C9A84C] font-['Bebas_Neue'] text-[0.95rem] tracking-[3px] no-underline transition-all duration-300 hover:bg-[#C9A84C] hover:text-black"
            >
              Agendar
            </a>
          </li>
        </ul>

        {/* Botão mobile */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden bg-transparent border-none text-[#C9A84C] text-[1.5rem] cursor-pointer"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Menu mobile dropdown */}
      {mobileOpen && (
        <div
          className="fixed top-[72px] left-0 right-0 bg-[#0A0705]/98 z-[99] px-8 py-6 border-b border-[#C9A84C]/12 flex flex-col gap-5 md:hidden"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace("ç", "c").replace("ê", "e")}`}
              onClick={() => setMobileOpen(false)}
              className="text-[#9E9E9E] no-underline font-['Cormorant_Garamond'] text-[1.1rem] tracking-[2px] hover:text-[#C9A84C] transition-colors"
            >
              {l}
            </a>
          ))}
          <a
            href="#agendamento"
            onClick={() => setMobileOpen(false)}
            className="bg-[#C9A84C] text-black py-3 px-6 font-['Bebas_Neue'] tracking-[3px] no-underline text-center hover:bg-[#D4B85C] transition-colors"
          >
            Agendar
          </a>
        </div>
      )}
    </>
  );
}