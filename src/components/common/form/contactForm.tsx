"use client";
import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import { InputMask } from "@react-input/mask";
import { Fragment, useState } from "react";
import { Controller, useForm } from "react-hook-form";

export default function ContactForm() {
  // Telefone
  function ValidacaoTelefone(
    input?: string | null,
    opts: { allowLandline?: boolean; allowCountryCode?: boolean } = {}
  ): boolean {
    const raw = input ?? "";
    if (!raw) return false;

    let digits = raw.replace(/\D/g, "");
    if (opts.allowCountryCode && digits.startsWith("55"))
      digits = digits.slice(2);
    if (/^(\d)\1+$/.test(digits)) return false;

    const ddd = digits.slice(0, 2);
    if (ddd.length !== 2 || ddd.startsWith("0")) return false;

    const firstSubscriber = digits[2];
    if (digits.length === 11) return firstSubscriber === "9";
    if (opts.allowLandline && digits.length === 10)
      return /[2-5]/.test(firstSubscriber);
    return false;
  }

  type Inputs = {
    nomeCompleto: string;
    email: string;
    telefone: string;
    service: string;
    mensagem: string;
    shareData: boolean;
  };

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<Inputs>();
  const [message, setMessage] = useState("");
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const WHATSAPP_NUMBER = "5519984467422";

  const onSubmit = (data: Inputs) => {
    if (!data.shareData) {
      setMessage("Você precisa concordar em compartilhar seus dados.");
      return;
    }

    setBtnDisabled(true);
    setMessage("");

    try {
      const text = `
*Novo contato pelo site*

*Nome:* ${data.nomeCompleto}
*Email:* ${data.email}
*Telefone:* ${data.telefone}
*Mensagem:* ${data.mensagem}
      `.trim();

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        text
      )}`;

      if (typeof window !== "undefined") {
        window.open(url, "_blank");
      }

      setIsOpen(true);
      reset();
      setMessage("");
    } catch (err) {
      console.error(err);
      setMessage("Ocorreu um erro ao redirecionar para o WhatsApp.");
    } finally {
      setBtnDisabled(false);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border-l-4 border-t-4 border-brand-50 rounded-2xl px-5 md:px-8 py-6 w-full"
      >
        <div className="divForm">
          <label htmlFor="nomeCompleto" className="labelForm">
            Nome Completo
          </label>
          <input
            type="text"
            id="nomeCompleto"
            className="inputForm"
            {...register("nomeCompleto", {
              required: "Nome Completo obrigatório.",
            })}
          />
          {errors.nomeCompleto && (
            <p className="errorForm">{errors.nomeCompleto.message}</p>
          )}
        </div>
        <div className="divForm">
          <label htmlFor="email" className="labelForm">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="inputForm"
            {...register("email", {
              required: "Email obrigatório.",
            })}
          />
          {errors.email && <p className="errorForm">{errors.email.message}</p>}
        </div>
        <div className="divForm">
          <label htmlFor="telefone" className="labelForm">
            Telefone
          </label>
          <Controller
            name="telefone"
            control={control}
            rules={{
              required: "Telefone é obrigatório",
              validate: (v) =>
                ValidacaoTelefone(v, { allowLandline: true }) ||
                "Telefone Inválido",
            }}
            render={({ field }) => (
              <InputMask
                id="telefone"
                mask="(##) #####-####"
                replacement={{ "#": /\d/ }}
                className="inputForm"
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                ref={field.ref as any}
              />
            )}
          />
          {errors.telefone && (
            <p className="errorForm">{errors.telefone.message}</p>
          )}
        </div>
        <div className="divForm">
          <label htmlFor="mensagem" className="labelForm">
            Deixe sua Mensagem
          </label>
          <textarea
            id="mensagem"
            className="inputForm h-30"
            {...register("mensagem", {
              required: "Mensagem é obrigatório.",
            })}
          />
          {errors.mensagem && (
            <p className="errorForm">{errors.mensagem.message}</p>
          )}
        </div>
        <div className="-mt-2">
          <input
            type="checkbox"
            id="shareData"
            {...register("shareData", {
              required: "Você precisa concordar em compartilhar seus dados",
            })}
            className="mr-2"
          />
          <label htmlFor="privacyConsent" className="text-sm text-black">
            Autorizo o uso dos meus dados para contato. Consulte nossa{" "}
            <Link
              href="/politica-privacidade"
              className="underline text-brand-100 hover:text-brand-200 transition duration-300"
            >
              Política de Privacidade
            </Link>
            .
          </label>
        </div>
        {errors.shareData && (
          <p className="errorForm bottom-0">{errors.shareData.message}</p>
        )}
        {message && <p className="text-center text-sm mt-4">{message}</p>}
        <div className="flex flex-row">
          <button
            disabled={btnDisabled}
            type="submit"
            className="rounded-md bg-brand-100 text-white px-9 py-2 text-md uppercase font-bold mt-3 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {btnDisabled ? "Redirecionando..." : "Enviar pelo WhatsApp"}
          </button>
        </div>
      </form>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => setIsOpen(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/10 backdrop-blur-xs bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all relative">
                  <div className="mt-2">
                    <h2 className="text-2xl font-bold text-center text-brand-100 mb-3">
                      Formulário Enviado!
                    </h2>
                    <p className="font-medium text-zinc-700 text-center mb-3">
                      Abrimos uma conversa no WhatsApp com seus dados
                    </p>
                  </div>

                  <div className="mt-4 flex place-content-center gap-x-2">
                    <button
                      type="button"
                      className="flex bg-brand-100 rounded-md duration-500 hover:shadow-2xl text-white py-2 px-6 md:px-10 font-semibold shadow-xl mt-3 group outline-none cursor-pointer"
                      onClick={() => setIsOpen(false)}
                    >
                      OK!
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
