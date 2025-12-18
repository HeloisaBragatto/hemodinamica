import { CalendarioIcon, ChatIcon, ProfissionalIcon, QualidadeIcon } from "@/components/layout/icon"
import { title } from "process"

export default function CareFeed() {
    return (
        <>
            <section className="bg-brand-50">
                <div className="row">
                    <div className="container">
                        <div className="flex flex-col items-center">
                            <h2 className="text-brand-100 text-2xl font-medium">Cuidado nos Menores Detalhes do seu Procedimento</h2>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-10 mt-10">
                                {cares.map(({ icon, title, text }, idx) =>
                                    <div key={idx} className="px-5 pt-5 pb-3 bg-brand-100 rounded-2xl max-w-60 text-white"> 
                                        <div className="w-14 mb-2">{icon}</div>
                                        <h3 className="font-bold mb-1">{title}</h3>
                                        <p>{ text}</p>
                                </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
} 

const cares = [
    {
        icon: <ProfissionalIcon />,
        title: "Profissionais Preparados",
        text: "Nossa equipe conta com médicos altamente qualificados para oferecer diagnósticos precisos e seguros.",
    },
    {
        icon:<ChatIcon/>,
    title: "Atendimento Humanizado",
    text:"Estamos sempre prontos para ouvir suas necessidades e esclarecer todas as suas dúvidas.",
    },
        {
        icon:<CalendarioIcon/>,
    title: "Agendamento Facilitado",
    text:"Escolha a data e o horário que melhor se encaixam na sua rotina, de forma prática e rápida.",
    },
        {
        icon:<QualidadeIcon/>,
    title: "Qualidade Garantida",
    text:"Trabalhamos com dedicação para assegurar eficiência, conforto e confiança em cada procedimento.",
    },
]