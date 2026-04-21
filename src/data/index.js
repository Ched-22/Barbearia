// ─── Serviços ───
export const SERVICES = [
  { num: "01", name: "Corte Clássico",     desc: "Técnica tradicional com acabamento perfeito. Inclui lavagem, modelagem e finalização.", price: "R$ 65",  dur: "45 min" },
  { num: "02", name: "Barba Completa",     desc: "Modelagem, hidratação, navalha quente e toalha quente. Uma experiência de outro nível.", price: "R$ 55",  dur: "40 min" },
  { num: "03", name: "Combo Premium",      desc: "Corte + barba completa com produtos importados, massagem capilar e finalização especial.", price: "R$110",  dur: "80 min" },
  { num: "04", name: "Tratamento Capilar", desc: "Hidratação profunda, reconstrução e nutrição para cabelos saudáveis e com brilho.", price: "R$ 80",  dur: "60 min" },
  { num: "05", name: "Relaxamento",        desc: "Massagem craniana completa com óleos essenciais. Relaxe corpo e mente.", price: "R$ 70",  dur: "50 min" },
  { num: "06", name: "VIP Experience",     desc: "Pacote exclusivo com drinque de boas-vindas, todos os serviços e produtos premium.", price: "R$220",  dur: "150 min" },
];

// ─── Equipe ───
export const TEAM = [
  { initials: "RC", name: "Rafael Correia",  role: "Master Barber",        ig: "@rafacortes"    },
  { initials: "BS", name: "Bruno Santos",    role: "Especialista em Barba", ig: "@brunobarbeiro" },
  { initials: "LM", name: "Luiz Meira",      role: "Hair Stylist",          ig: "@luizmeira"     },
  { initials: "FA", name: "Felipe Arantes",  role: "Navalha Expert",        ig: "@felipeartes"   },
];

// ─── Informações de contato (usado em Agendamento) ───
export const INFO_ITEMS = [
  { title: "📍 Endereço",      content: "Rua das Acácias, 247 — Centro\nSão Paulo, SP — CEP 01310-100" },
  { title: "⏰ Funcionamento", content: "Seg–Sex: 9h às 20h\nSábado: 9h às 18h\nDomingo: 10h às 15h"  },
  { title: "📞 Contato",      content: "WhatsApp: (11) 99876-5432\ncontato@navalhaeestilo.com.br"      },
  { title: "🚗 Estacionamento", content: "Conveniado a 50m. Apresente comprovante na recepção."        },
];

// ─── Horários disponíveis ───
export const HORARIOS = [
  "09:00","09:45","10:30","11:15","12:00",
  "14:00","14:45","15:30","16:15","17:00","17:45","18:30",
];

// ─── Links do Footer ───
export const FOOTER_COLS = [
  { title: "Serviços", links: ["Corte Clássico","Barba Completa","Combo Premium","VIP Experience","Tratamentos"] },
  { title: "Empresa",  links: ["Sobre nós","Nossa equipe","Galeria","Blog","Franquias"] },
  { title: "Contato",  links: ["WhatsApp","Instagram","Google Maps","E-mail","Agendar"] },
];
