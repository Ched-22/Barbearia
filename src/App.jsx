import { FontLoader, GoldLine } from "./components/ui";
import { Navbar }        from "./components/Navbar";
import { Hero }          from "./components/Hero";
import { Sobre }         from "./components/Sobre";
import { Servicos }      from "./components/Servicos";
import { Equipe }        from "./components/Equipe";
import { Agendamento }   from "./components/Agendamento";
import { Footer }        from "./components/Footer";
import { WppButton } from "./components/WppButton";

export default function App() {
  return (
    <>
      {/* Carrega as fontes premium (Bebas Neue, Playfair Display, Cormorant Garamond) */}
      <FontLoader />

      {/* Navegação fixa */}
      <Navbar />

      {/* Seções da página */}
      <Hero />
      <Sobre />
      <GoldLine />
      <Servicos />
      <Equipe />
      <GoldLine />
      <Agendamento />
      <Footer />

      {/* Botão flutuante de WhatsApp */}
      <WppButton />
    </>
  );
}