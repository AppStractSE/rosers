import { NextResponse, type NextRequest } from "next/server";

interface ContactFormData {
  FullName: string;
  Email: string;
  BusinessName?: string;
  PhoneNumber: string;
  Message: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const str = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function buildHtml(data: ContactFormData) {
  const row = (label: string, value: string) =>
    `<p><strong>${label}:</strong></p><p>${value}</p>`;
  const email = escapeHtml(data.Email);
  const phone = escapeHtml(data.PhoneNumber);
  return [
    "<div>",
    row("Namn", escapeHtml(data.FullName)),
    row("Email", `<a href="mailto:${email}">${email}</a>`),
    row("Telefon", `<a href="tel:${phone}">${phone}</a>`),
    row("Företag", escapeHtml(data.BusinessName ?? "")),
    row("Meddelande", escapeHtml(data.Message).replace(/\n/g, "<br>")),
    "</div>",
  ].join("");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const data: ContactFormData = {
    FullName: str(body.FullName, 50),
    Email: str(body.Email, 254),
    BusinessName: str(body.BusinessName, 100),
    PhoneNumber: str(body.PhoneNumber, 20),
    Message: str(body.Message, 500),
  };

  if (
    data.FullName.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email) ||
    data.PhoneNumber.length < 10 ||
    data.Message.length < 10
  ) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  try {
    const response = await fetch(
      "https://api.appstract.se/mail/sendcontactform",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Bearer: `${process.env.API_KEY}`,
        },
        body: JSON.stringify({
          Name: data.FullName,
          Email: data.Email,
          Subject: `Kontaktformulär - ${data.FullName}`,
          Message: data.Message,
          MessageHtml: buildHtml(data),
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`Mail API responded ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form failed:", error);
    return NextResponse.json({ success: false }, { status: 502 });
  }
}
