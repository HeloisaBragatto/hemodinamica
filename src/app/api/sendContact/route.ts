import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nomeCompleto, email, telefone, mensagem } = body;

    if (!nomeCompleto || !email || !telefone || !mensagem) {
      return NextResponse.json(
        { error: "Todos os campos são obrigatórios." },
        { status: 400 }
      );
    }

    // Transporter do Outlook (Office 365 / Hotmail / Live)
    const transporter = nodemailer.createTransport({
      host: "smtp.office365.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Formulário Hemodinâmica" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO ?? process.env.EMAIL_USER,
      replyTo: email,
      subject: `Nova mensagem de ${nomeCompleto}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 16px;">
          <h2>📩 Novo contato recebido</h2>
          <p><strong>Nome:</strong> ${nomeCompleto}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Telefone:</strong> ${telefone}</p>
          <p><strong>Mensagem:</strong><br/>${mensagem}</p>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "E-mail enviado com sucesso!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    return NextResponse.json(
      { error: "Falha ao enviar o e-mail." },
      { status: 500 }
    );
  }
}
