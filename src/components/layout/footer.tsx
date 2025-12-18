import Image from "next/image";
import LogoHorizontal from "../../../public/img/logo/unicooSemFundo.webp";
import { hemodinamica } from "@/lib/hemodinamica";
import Link from "next/link";

export default function Footer() {
  const date = new Date(Date.now());
  return (
    <>
      <section className="bg-brand-100">
        <div className="row">
          <div className="container">
            <div className="flex flex-col-reverse sm:flex-row justify-between lg:justify-center ">
              <div className="w-70">
                <Image
                  src={LogoHorizontal}
                  alt={`Logo` + hemodinamica.logoAlt}
                  title={`Logo` + hemodinamica.logoAlt}
                  loading="eager"
                  className="my-auto w-full block "
                  width={124}
                  height={39}
                />
              </div>
              <div className="space-y-1 text-white">
                <div>
                  <a
                    href={hemodinamica.address.link}
                    className="flex flex-row gap-x-0.5"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="mt-1">{hemodinamica.address.icon}</span>
                    <p>{hemodinamica.address.text}</p>
                  </a>
                </div>
                <div className="flex flex-row gap-x-0.5">
                  <span className="mt-1">{hemodinamica.openingHours.icon}</span>
                  <p>{hemodinamica.openingHours.text}</p>
                </div>
                <div>
                  <a
                    href={`mailto:${hemodinamica.contact.email.text}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row gap-x-0.5"
                  >
                    <span className="mt-1">
                      {hemodinamica.contact.email.icon}
                    </span>
                    <p>{hemodinamica.contact.email.text}</p>
                  </a>
                </div>
                <div>
                  <a
                    href={hemodinamica.contact.phone.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-row gap-x-0.5"
                  >
                    <span className="mt-1">
                      {hemodinamica.contact.phone.icon}
                    </span>
                    <p>{hemodinamica.contact.phone.number}</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="px-3 py-1 shadow-2xl shadow-white/50 bg-brand-100">
        <div className="row">
          <div className="container flex flex-row flex-wrap justify-center items-center md:justify-between place-content-between py-5">
            <div>
              <Link
                href="/politica-privacidade"
                className="text-white text-center text-sm font-medium"
              >
                Política de Privacidade
              </Link>
            </div>
            <div>
              <p className="text-white text-center text-sm font-medium">
                &copy;{date.getFullYear()} Hemodinamica. Todos os Diretos
                Reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
