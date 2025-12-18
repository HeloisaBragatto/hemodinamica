"use client";

import React, { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/pt-br";

dayjs.locale("pt-br");

const horariosDisponiveis = [
  "16:50 H",
  "17:00 H",
  "17:30 H",
  "18:00 H",
  "18:30 H",
  "19:00 H",
  "19:30 H",
  "20:00 H",
  "20:30 H",
  "21:00 H",
  "21:30 H",
  "22:00 H",
];

const procedimentosDisponiveis = [
  "Arteriografia Angiografia",
  "Cateterismo Cardíaco",
  "Angioplastia Coronária",
  "Estudo Eletrofisiológico",
];

export default function Agendamento() {
  const [nome, setNome] = useState("");
  const [convenio, setConvenio] = useState("");
  const [cpf, setCpf] = useState("");

  const [dataSelecionada, setDataSelecionada] = useState<string | null>(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState<string | null>(
    null
  );
  const [procedimentoSelecionado, setProcedimentoSelecionado] = useState<
    string | null
  >(null);

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: string }>({
    text: "",
    type: "",
  });

  const [currentMonth, setCurrentMonth] = useState<Dayjs>(
    dayjs().startOf("month")
  );

  const showFeedback = (text: string, type: string = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 4000);
  };

  const getDayDetails = (date: Dayjs) => {
    const isToday = date.isSame(dayjs(), "day");
    const isPast = date.isBefore(dayjs(), "day");
    const isSelected = dataSelecionada === date.format("YYYY-MM-DD");
    return { isToday, isPast, isSelected };
  };

  const renderCalendar = () => {
    const startOfMonth = currentMonth.startOf("month");
    const firstDayOfWeek = startOfMonth.day();
    const daysInMonth = currentMonth.daysInMonth();
    const days = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="p-1"></div>);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = currentMonth.date(i);
      const { isPast, isSelected } = getDayDetails(date);
      const formattedDate = date.format("YYYY-MM-DD");

      days.push(
        <button
          key={i}
          disabled={isPast}
          className={`text-center py-1 rounded-sm text-sm transition cursor-pointer ${
            isPast
              ? "opacity-40 cursor-not-allowed text-white"
              : isSelected
              ? "bg-white text-brand-100 font-bold shadow-md"
              : "text-white hover:bg-brand-50 hover:scale-[103%]"
          }`}
          onClick={() => setDataSelecionada(formattedDate)}
        >
          {i}
        </button>
      );
    }
    return days;
  };

  const handleNextMonth = () => {
    if (currentMonth.isBefore(dayjs().add(12, "month"), "month")) {
      setCurrentMonth(currentMonth.add(1, "month"));
      setDataSelecionada(null);
    }
  };

  const handlePrevMonth = () => {
    if (
      !currentMonth.isSame(dayjs(), "month") &&
      currentMonth.isAfter(dayjs(), "month")
    ) {
      setCurrentMonth(currentMonth.subtract(1, "month"));
      setDataSelecionada(null);
    }
  };

  const handleAgendar = async () => {
    if (
      !dataSelecionada ||
      !horarioSelecionado ||
      !procedimentoSelecionado ||
      !nome ||
      !convenio ||
      !cpf
    ) {
      showFeedback(
        "Por favor, preencha todos os campos e selecione data, hora e procedimento.",
        "error"
      );
      return;
    }

    setIsLoading(true);

    const numeroClinica = "5519984467422";
    const dataFormatada = dayjs(dataSelecionada).format("DD/MM/YYYY");

    const mensagem = `
Novo agendamento:

Nome: ${nome}
Convênio: ${convenio}
CPF: ${cpf}

Data: ${dataFormatada}
Horário: ${horarioSelecionado}
Procedimento: ${procedimentoSelecionado}
`;

    const urlWhatsApp = `https://wa.me/${numeroClinica}?text=${encodeURIComponent(
      mensagem
    )}`;

    window.open(urlWhatsApp, "_blank");

    showFeedback(
      "Redirecionando para o WhatsApp com os dados do agendamento.",
      "success"
    );

    setDataSelecionada(null);
    setHorarioSelecionado(null);
    setProcedimentoSelecionado(null);
    setNome("");
    setConvenio("");
    setCpf("");
    setIsLoading(false);
  };

  const isFormularioCompleto = Boolean(
    nome && convenio && cpf && dataSelecionada
  );

  return (
    <section id="agenda" className="scroll-my-15">
      <div className="row">
        <div className="container">
          <div className="font-sans">
            <h1 className="text-2xl md:text-3xl font-extrabold mb-8 text-brand-100 max-w-7xl mx-auto">
              Escolha o Melhor Horário para Você
            </h1>

            <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
              <div className="flex flex-col w-full lg:w-96 rounded-xl overflow-hidden shadow-2xl">
                <div className="bg-brand-100 px-4 py-5 flex flex-col items-center">
                  <div className="flex justify-center gap-x-3 items-center w-full mb-2 text-white">
                    <button
                      onClick={handlePrevMonth}
                      disabled={currentMonth.isSame(
                        dayjs().startOf("month"),
                        "month"
                      )}
                      className="text-white disabled:opacity-30 disabled:cursor-not-allowed text-2xl mb-2 cursor-pointer"
                    >
                      &laquo;
                    </button>
                    <span className="text-white font-bold tracking-widest text-lg">
                      {currentMonth.format("MMM").toUpperCase()}{" "}
                      {currentMonth.format("YYYY")}
                    </span>
                    <button
                      onClick={handleNextMonth}
                      className="text-white text-2xl mb-2 cursor-pointer"
                    >
                      &raquo;
                    </button>
                  </div>

                  <div className="grid grid-cols-7 w-full text-white text-xs font-semibold uppercase mb-2">
                    {["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SAB"].map(
                      (d) => (
                        <div key={d} className="text-center">
                          {d}
                        </div>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-7 w-full gap-1">
                    {renderCalendar()}
                  </div>
                </div>

                <div className="bg-brand-100 p-6">
                  <h2 className="text-white text-lg font-bold ">
                    Dados Obrigatórios
                  </h2>
                  <p className="text-white text-sm -mt-1 mb-2">
                    Preencha os campos para agendar
                  </p>
                  <div className="flex flex-col">
                    <label className="text-white font-medium">Nome</label>
                    <input
                      type="text"
                      placeholder="Digite seu Nome"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      className="text-brand-100 bg-white active:bg-brand-100/5 py-1.5 px-2 border border-brand-100/50 focus:outline-none rounded-sm focus:border-brand-100/60 opacity-90"
                    />

                    <label className="text-white font-medium mt-2">
                      Nº do Convênio
                    </label>
                    <input
                      type="text"
                      placeholder="Digite seu Nº do convênio"
                      value={convenio}
                      onChange={(e) => setConvenio(e.target.value)}
                      className="text-brand-100 bg-white active:bg-brand-100/5 py-1.5 px-2 border border-brand-100/50 focus:outline-none rounded-sm focus:border-brand-100/60 opacity-90"
                    />

                    <label className="text-white font-medium mt-2">CPF</label>
                    <input
                      type="text"
                      placeholder="Digite seu Nº de CPF"
                      value={cpf}
                      onChange={(e) => setCpf(e.target.value)}
                      className="text-brand-100 bg-white active:bg-brand-100/5 py-1.5 px-2 border border-brand-100/50 focus:outline-none rounded-sm focus:border-brand-100/60 opacity-90"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 my-auto h-full text-brand-100 border-r-4 border-b-4 border-brand-50 rounded-2xl">
                <div>
                  <h3 className="text-xl font-bold mb-4">Horários</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
                    {horariosDisponiveis.map((h) => (
                      <button
                        key={h}
                        disabled={!isFormularioCompleto}
                        className={`py-3 rounded-md text-sm font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed ${
                          horarioSelecionado === h
                            ? "bg-brand-100 text-white shadow-sm"
                            : "bg-brand-100 text-white opacity-80 hover:scale-[101%] transition-all duration-500 hover:shadow-sm"
                        }`}
                        onClick={() => setHorarioSelecionado(h)}
                      >
                        {h}
                      </button>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold mb-4">Procedimentos</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-8">
                    {procedimentosDisponiveis.map((p, index) => (
                      <button
                        key={index}
                        disabled={!isFormularioCompleto}
                        className={`py-3 rounded-md text-sm font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed ${
                          procedimentoSelecionado === p
                            ? "bg-brand-100 text-white shadow-sm"
                            : "bg-brand-100 text-white opacity-80 hover:scale-[101%] transition-all duration-500 hover:shadow-sm"
                        }`}
                        onClick={() => setProcedimentoSelecionado(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 justify-end ">
                  <button
                    disabled={
                      isLoading ||
                      !dataSelecionada ||
                      !horarioSelecionado ||
                      !procedimentoSelecionado ||
                      !isFormularioCompleto
                    }
                    onClick={handleAgendar}
                    className="bg-brand-100 text-white rounded-md px-6 text-md uppercase font-bold shadow-xl hover:-translate-y-1 transition duration-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? "AGENDANDO..." : "AGENDAR"}
                  </button>
                  <a
                    href="https://wa.me/19984467422"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-100 text-white rounded-md px-6 py-2 text-md uppercase font-bold shadow-xl hover:-translate-y-1 transition duration-500 cursor-pointer"
                  >
                    CHAT
                  </a>
                </div>
              </div>
            </div>

            {message.text && (
              <div
                className={`fixed bottom-4 right-4 p-4 rounded-lg shadow-2xl text-white font-semibold transition-opacity duration-300 ${
                  message.type === "success" ? "bg-green-500" : "bg-red-500"
                }`}
              >
                {message.text}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
