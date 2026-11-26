import "server-only";
import nodemailer from "nodemailer";
import type { ContactInput } from "./validations";
import { inquiryTypes } from "@/data/inquiry";

export function isEmailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContactEmail(data: ContactInput) {
  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const inquiryLabel = inquiryTypes.find((t) => t.value === data.inquiry)?.label ?? data.inquiry;
  const to = process.env.CONTACT_EMAIL || "57yearsofsoulmusicradio@gmail.com";
  const from = process.env.SMTP_FROM || process.env.SMTP_USER!;
  const rows: [string, string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Business / Artist", data.organization || "—"],
    ["Inquiry type", inquiryLabel],
    ["Subject", data.subject],
  ];

  await transporter.sendMail({
    from: `"Soul 57 Website" <${from}>`,
    to,
    replyTo: { name: data.name, address: data.email },
    subject: `[${inquiryLabel}] ${data.subject}`.slice(0, 200),
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`,
    html: `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`)
      .join("")}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(data.message)}</p>`,
  });
}
