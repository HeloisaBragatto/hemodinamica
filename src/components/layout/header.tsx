"use client";
import navigation from "../../lib/navigation";
import Link from "next/link";
import LogoHorizontal from "../../../public/img/logo/unicooSemFundo.webp";
import { Fragment, useEffect, useState } from "react";
import { Transition } from "@headlessui/react";
import Image from "next/image";
import { hemodinamica } from "@/lib/hemodinamica";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [navbar, setNavbar] = useState(false);
  useEffect(() => {
    changeBackground();
    window.addEventListener("scroll", changeBackground);
  }, []);

  const changeBackground = () => {
    if (window.scrollY >= 30) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };
  return (
    <>
      {/* <div className="w-full bg-brand-100 px-5 py-1 flex flex-row justify-between">
                    <div>
                        <a href={`mailto:${hemodinamica.contact.email}`}>{hemodinamica.contact.email }</a>
                    </div>
                </div> */}
      <header>
        <nav
          className={`fixed top-0 z-50 w-full px-5 py-4 md:px-2 lg:px-20 ${
            navbar
              ? "animate-slideInDown bg-brand-50 mt-0 backdrop-blur-sm"
              : ``
          } `}
        >
          <div className="row">
            <div className="container flex w-full items-center justify-between gap-x-2">
              <div className="relative flex-row items-center gap-x-3 md:flex">
                <div className="relative z-10 my-auto block left-0">
                  <div
                    className={`my-auto w-[6rem] sm:w-[7rem] md:mx-auto md:w-[9rem] lg:w-[9rem] xl:w-[11rem]`}
                  >
                    <Link href="/">
                      <Image
                        src={LogoHorizontal}
                        alt={`Logo` + hemodinamica.logoAlt}
                        title={`Logo` + hemodinamica.logoAlt}
                        loading="eager"
                        className="my-auto w-full block"
                        width={124}
                        height={39}
                      />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="hidden w-full flex-row items-end lg:flex place-content-end">
                <div className="flex items-center">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={`${item.href}`}
                      className={`uppercase font-medium text-sm ${
                        navbar ? "text-white" : "text-brand-100"
                      } cursor-pointer px-5 text-center tracking-wider whitespace-nowrap`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Link
                    href="/#contato"
                    className={`uppercase font-medium text-sm ${
                      navbar ? "text-white" : "text-brand-100"
                    } cursor-pointer px-5 text-center tracking-wider whitespace-nowrap`}
                  >
                    Contato
                  </Link>
                </div>
              </div>
              <div className="flex lg:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  type="button"
                  className="inline-flex items-center justify-center rounded-md text-brand-100 outline-none my-auto "
                  aria-controls="mobile-menu"
                  aria-expanded="false"
                >
                  <span className="sr-only">Open main menu</span>
                  {!isOpen ? (
                    <svg
                      className="block h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="block h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
          <Transition show={isOpen} as={Fragment}>
            <Transition.Child
              enter="transition ease-out duration-100 transform"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition ease-in duration-75 transform"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="lg:hidden" id="mobile-menu">
                <div className="bg-brand-100 -mx-5 space-y-1 px-2 py-7 sm:px-3">
                  <div>
                    {navigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block cursor-pointer px-3 py-2 text-sm font-light font-overpass uppercase tracking-wider text-white"
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/#contato"
                      className="block cursor-pointer px-3 py-2 text-sm font-light font-overpass uppercase tracking-wider text-white"
                    >
                      Contato
                    </Link>
                  </div>
                </div>
              </div>
            </Transition.Child>
          </Transition>
        </nav>
      </header>
    </>
  );
}
