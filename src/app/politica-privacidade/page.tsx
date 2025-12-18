import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import { hemodinamica } from "@/lib/hemodinamica";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Política de Privacidade",
    template: `%s | ${hemodinamica.name}`,
  },
  description:
    "Saiba como tratamos e protegemos dados clínicos e operacionais do setor de Hemodinâmica. Garantimos segurança, sigilo e conformidade com normas hospitalares e LGPD.",
  alternates: {
    canonical: `${hemodinamica.url}/politica-privacidade`,
  },
  openGraph: {
    title: `Política de Privacidade | ${hemodinamica.name}`,
    description:
      "Conheça nossa Política de Privacidade e entenda como protegemos informações sensíveis relacionadas ao setor de Hemodinâmica com total segurança e transparência.",
    url: `${hemodinamica.url}/politica-privacidade`,
  },
};

export default function PoliticaPrivacidadePage() {
  return (
    <>
      <Header />
      <section>
        <div className="row">
          <div className="container mt-15" id="politica-privacidade">
            <h1 className="text-brand-100 text-3xl font-bold">
              Política de Privacidade
            </h1>
            <p className="mb-2 leading-relaxed">
              A <strong className="text-brand-200">{hemodinamica.name}</strong>{" "}
              respeita a sua privacidade e está comprometida em protegê-la. Este
              documento detalha as práticas adotadas para coletar, usar,
              proteger e divulgar as informações dos usuários que acessam o site{" "}
              <strong className="text-brand-200">{hemodinamica.name}</strong> e
              outros sites que operamos.
            </p>
            <p className="mb-2 leading-relaxed">
              Solicitamos informações pessoais apenas quando realmente
              precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios
              justos e legais, com o seu conhecimento e consentimento. Também
              informamos por que estamos coletando e como será usado.
            </p>
            <p className="mb-2 leading-relaxed">
              Apenas retemos as informações coletadas pelo tempo necessário para
              fornecer o serviço solicitado. Quando armazenamos dados,
              protegemos dentro de meios comercialmente aceitáveis ​​para evitar
              perdas e roubos, bem como acesso, divulgação, cópia, uso ou
              modificação não autorizados.
            </p>
            <p className="mb-2 leading-relaxed">
              Não compartilhamos informações de identificação pessoal
              publicamente ou com terceiros, exceto quando exigido por lei.
            </p>
            <p className="mb-2 leading-relaxed">
              O nosso site pode ter links para sites externos que não são
              operados por nós. Esteja ciente de que não temos controle sobre o
              conteúdo e práticas desses sites e não podemos aceitar
              responsabilidade por suas respectivas&nbsp; políticas de
              privacidade.
            </p>
            <p className="mb-2 leading-relaxed">
              Você é livre para recusar a nossa solicitação de informações
              pessoais, entendendo que talvez não possamos fornecer alguns dos
              serviços desejados.
            </p>
            <p className="mb-2 leading-relaxed">
              O uso continuado de nosso site será considerado como aceitação de
              nossas práticas em torno de privacidade e informações pessoais. Se
              você tiver alguma dúvida sobre como lidamos com dados do usuário e
              informações pessoais, entre em contacto connosco.
            </p>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Coleta e Uso de Informações
            </h3>
            <p className="mb-2 leading-relaxed">
              Coletamos informações pessoais apenas quando necessário para
              fornecer serviços solicitados. Esse processo é realizado com
              transparência, informando claramente o motivo e obtendo o
              consentimento do usuário.
            </p>
            <p className="mb-2 leading-relaxed">
              As informações coletadas serão utilizadas para:
            </p>
            <ul className="list-inside list-disc">
              <li>Fornecer serviços e suporte ao usuário.</li>
              <li>Personalizar a experiência do usuário.</li>
              <li>Melhorar a operação do site.</li>
            </ul>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Armazenamento e Proteção de Dados
            </h3>
            <p className="mb-2 leading-relaxed">
              Os dados coletados são armazenados apenas pelo tempo necessário
              para cumprir a finalidade para a qual foram coletados. Utilizamos
              medidas comercialmente aceitáveis para protegê-los contra perdas,
              roubos, acessos não autorizados, alterações ou divulgações.
            </p>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Compartilhamento de Informações
            </h3>
            <p className="mb-2 leading-relaxed">
              As informações de identificação pessoal não serão compartilhadas
              publicamente ou com terceiros, exceto nos seguintes casos:
            </p>
            <ul className="list-inside list-disc">
              <li>Quando exigido por lei.</li>
              <li>
                Para cumprir obrigações legais ou proteger nossos direitos.
              </li>
            </ul>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Links para Sites de Terceiros
            </h3>
            <p className="mb-2 leading-relaxed">
              Nosso site pode conter links para sites externos que não são
              operados por nós. Não nos responsabilizamos pelas práticas de
              privacidade desses sites. Recomendamos que revise as políticas de
              privacidade deles antes de fornecer qualquer dado.
            </p>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Cookies e Publicidade
            </h3>
            <p className="mb-2 leading-relaxed">Utilizamos cookies para:</p>
            <ul className="list-inside list-disc">
              <li>Melhorar a funcionalidade do site.</li>
              <li>Rastrear acessos de parceiros afiliados.</li>
            </ul>
            <p className="mb-2 leading-relaxed">
              Esses cookies coletam dados de forma anônima e podem ser
              desativados pelo usuário nas configurações do navegador. No
              entanto, a desativação pode afetar a experiência no site.
            </p>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Compromisso do Usuário
            </h3>
            <p className="mb-2 leading-relaxed">O usuário concorda em:</p>
            <ul className="list-inside list-disc">
              <li>Não praticar atividades ilegais no site.</li>
              <li>
                Não difundir conteúdo ofensivo, racista, pornográfico ou que
                promova terrorismo e discriminação.
              </li>
              <li>
                Não danificar os sistemas da{" "}
                <strong className="text-brand-200">{hemodinamica.name}</strong>{" "}
                com a introdução de vírus ou outros softwares maliciosos.
              </li>
            </ul>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Direitos do Usuário
            </h3>
            <p className="mb-2 leading-relaxed">O usuário tem o direito de:</p>
            <ul className="list-inside">
              <li>Solicitar informações sobre os dados coletados.</li>
              <li>Corrigir ou excluir dados pessoais armazenados.</li>
              <li>
                Recusar o fornecimento de informações pessoais, entendendo que
                isso pode limitar a experiência no site.
              </li>
            </ul>
            <h3 className="text-xl font-semibold mt-8 mb-3 text-brand-100">
              Mais Informações
            </h3>
            <p className="mb-2 leading-relaxed">
              Estamos disponíveis para esclarecer dúvidas sobre esta Política de
              Privacidade. Caso tenha alguma pergunta, entre em contato conosco
              por meio dos canais disponíveis em nosso site.
            </p>
            <p className="mb-2 leading-relaxed">
              A <strong className="text-brand-200">{hemodinamica.name}</strong>{" "}
              pode atualizar esta política periodicamente. Recomendamos que
              revise este documento regularmente para estar ciente das práticas
              mais recentes.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
