import Agendamento from "@/components/common/calendar/calendar";
import CareFeed from "@/components/common/feed/careFeed";
import ContactFeed from "@/components/common/feed/contactFeed";
import ProceedingFeed from "@/components/common/feed/proceedingFeed";
import Hero from "@/components/common/hero/hero";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import { hemodinamica } from "@/lib/hemodinamica";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Centro de Hemodinâmica",
    template: `%s | ${hemodinamica.name}`,
  },
  description:
    "Sistema desenvolvido para aprimorar a rotina do setor de Hemodinâmica: gestão de materiais, suporte a procedimentos, monitoramento, produtividade e segurança assistencial.",
  alternates: {
    canonical: `${hemodinamica.url}/`,
  },
  openGraph: {
    title: `Centro de Hemodinâmica | ${hemodinamica.name}`,
    description:
      "Tecnologia aplicada à Hemodinâmica para tornar processos mais seguros, ágeis e eficientes. Plataforma integrada ao fluxo hospitalar.",
    url: `${hemodinamica.url}/`,
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Agendamento />
      <ProceedingFeed />
      <CareFeed />
      <ContactFeed />
      <Footer />
    </>
  );
}
