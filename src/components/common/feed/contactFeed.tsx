import { hemodinamica } from "@/lib/hemodinamica";
import ContactForm from "../form/contactForm";

export default function ContactFeed() {
  return (
    <section id="contato" className="scroll-my-15">
      <div className="row">
        <div className="container">
          <h2 className="text-brand-100 text-2xl md:text-4xl font-bold whitespace-nowrap mb-3">
            Teve Alguma Dúvida? <br />
            <span className="text-brand-100/50">Entre em Contato</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-between gap-x-15 gap-y-6">
            <ContactForm />
            <div className="hidden max-w-lg text-white md:grid md:grid-rows-4 gap-y-4 max-h-96">
              <div className="bg-brand-100 px-5 py-4 rounded-tl-2xl rounded-tr-2xl flex gap-5">
                <p className="inline-block text-2xl my-auto">
                  {hemodinamica.address.icon}
                </p>
                <p className="my-auto">{hemodinamica.address.text}</p>
              </div>
              <div className="bg-brand-100 px-5 py-4 flex gap-5">
                <p className="inline-block text-2xl my-auto">
                  {hemodinamica.openingHours.icon}
                </p>
                <p className="my-auto">{hemodinamica.openingHours.text}</p>
              </div>
              <div className="bg-brand-100 px-5 py-4 flex gap-5">
                <p className="inline-block text-2xl my-auto">
                  {hemodinamica.contact.phone.icon}
                </p>
                <p className="my-auto">{hemodinamica.contact.phone.number}</p>
              </div>
              <div className="bg-brand-100 px-5 py-4 rounded-bl-2xl rounded-br-2xl flex gap-5">
                <p className="inline-block text-2xl my-auto">
                  {hemodinamica.contact.email.icon}
                </p>
                <p className="my-auto">{hemodinamica.contact.email.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
