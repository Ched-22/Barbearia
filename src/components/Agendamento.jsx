import { useState } from "react";
import { Reveal, SectionTag } from "./ui";
import { SERVICES, INFO_ITEMS, HORARIOS } from "../data";

export function Agendamento() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nome: "", tel: "", servico: "", data: "", hora: "" });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ nome: "", tel: "", servico: "", data: "", hora: "" });
    }, 3000);
  };

  return (
    <section
      id="agendamento"
      className="py-20 md:py-[130px] px-6 md:px-20 grid md:grid-cols-2 gap-12 md:gap-20 items-start bg-black"
    >
      {/* ── Formulário ── */}
      <div>
        <Reveal>
          <SectionTag>Reserve seu horário</SectionTag>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.4rem,4vw,3.6rem)] font-bold leading-[1.1] mb-5">
            Agendar <em className="italic text-[#C9A84C]">online</em>
          </h2>
        </Reveal>

        <Reveal delay={180}>
          <p className="font-['Cormorant_Garamond'] text-gray-400 leading-relaxed mb-9">
            Confirmação imediata por WhatsApp ou e-mail.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <form onSubmit={handleSubmit}>
            {/* Nome */}
            <div className="mb-5">
              <label className="block font-['Bebas_Neue'] tracking-[3px] text-[0.75rem] text-[#C9A84C] mb-2">
                Seu Nome
              </label>
              <input
                required
                className="w-full bg-[#0D0D0D] border border-[#C9A84C]/10 text-[#F5E6D3] p-4 font-['Cormorant_Garamond'] text-[1rem] outline-none transition-colors duration-300 focus:border-[#C9A84C]/50"
                placeholder="Nome completo"
                value={form.nome}
                onChange={update("nome")}
              />
            </div>

            {/* Telefone + Serviço */}
            <div className="grid md:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block font-['Bebas_Neue'] tracking-[3px] text-[0.75rem] text-[#C9A84C] mb-2">
                  Telefone
                </label>
                <input
                  required
                  className="w-full bg-[#0D0D0D] border border-[#C9A84C]/10 text-[#F5E6D3] p-4 font-['Cormorant_Garamond'] text-[1rem] outline-none transition-colors duration-300 focus:border-[#C9A84C]/50"
                  placeholder="(11) 99999-9999"
                  value={form.tel}
                  onChange={update("tel")}
                />
              </div>
              <div>
                <label className="block font-['Bebas_Neue'] tracking-[3px] text-[0.75rem] text-[#C9A84C] mb-2">
                  Serviço
                </label>
                <select
                  required
                  className="w-full bg-[#0D0D0D] border border-[#C9A84C]/10 text-[#F5E6D3] p-4 font-['Cormorant_Garamond'] text-[1rem] outline-none transition-colors duration-300 focus:border-[#C9A84C]/50 cursor-pointer"
                  value={form.servico}
                  onChange={update("servico")}
                >
                  <option value="" disabled>Escolha...</option>
                  {SERVICES.map((s) => (
                    <option key={s.num}>{s.name} — {s.price}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Data + Horário */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block font-['Bebas_Neue'] tracking-[3px] text-[0.75rem] text-[#C9A84C] mb-2">
                  Data
                </label>
                <input
                  required
                  type="date"
                  className="w-full bg-[#0D0D0D] border border-[#C9A84C]/10 text-[#F5E6D3] p-4 font-['Cormorant_Garamond'] text-[1rem] outline-none transition-colors duration-300 focus:border-[#C9A84C]/50"
                  value={form.data}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={update("data")}
                />
              </div>
              <div>
                <label className="block font-['Bebas_Neue'] tracking-[3px] text-[0.75rem] text-[#C9A84C] mb-2">
                  Horário
                </label>
                <select
                  required
                  className="w-full bg-[#0D0D0D] border border-[#C9A84C]/10 text-[#F5E6D3] p-4 font-['Cormorant_Garamond'] text-[1rem] outline-none transition-colors duration-300 focus:border-[#C9A84C]/50 cursor-pointer"
                  value={form.hora}
                  onChange={update("hora")}
                >
                  <option value="" disabled>Horário...</option>
                  {HORARIOS.map((h) => <option key={h}>{h}</option>)}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full border-none py-[18px] font-['Bebas_Neue'] text-[1.1rem] tracking-[4px] cursor-pointer transition-all duration-300 ${
                submitted 
                  ? "bg-[#2e7d32] text-white" 
                  : "bg-[#C9A84C] text-black hover:bg-[#D4B85C]"
              }`}
            >
              {submitted ? "✓ Agendamento Confirmado!" : "Confirmar Agendamento →"}
            </button>
          </form>
        </Reveal>
      </div>

      {/* ── Informações de contato ── */}
      <Reveal delay={200}>
        <div className="bg-[#1A1A1A] p-12 md:p-[52px_48px] border-l-4 border-l-[#C9A84C]">
          {INFO_ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`${
                i < INFO_ITEMS.length - 1 
                  ? "mb-9 pb-9 border-b border-[#C9A84C]/10" 
                  : "mb-0 pb-0"
              }`}
            >
              <div className="font-['Bebas_Neue'] tracking-[4px] text-[0.8rem] text-[#C9A84C] mb-2.5">
                {item.title}
              </div>
              <div className="font-['Cormorant_Garamond'] text-[1rem] text-gray-400 leading-relaxed whitespace-pre-line">
                {item.content}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}