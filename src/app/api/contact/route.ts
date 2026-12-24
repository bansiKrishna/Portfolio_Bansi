import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return Response.json(
        { error: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return Response.json(
        { error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    // Optional Resend integration when configured in environment variables
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail =
      process.env.CONTACT_TO_EMAIL || "acharybansi@gmail.com";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [contactToEmail],
          reply_to: email,
          subject: subject || `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return Response.json(
          {
            error:
              "Email provider rejected the request. Please email achaarybansi@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return Response.json({
        ok: true,
        delivered: true,
        message: "Thank you! Your message has been sent to Bansi Krishna.",
      });
    }

    // Honest response when no email provider API key is configured
    return Response.json({
      ok: true,
      delivered: false,
      message:
        "Message validated! Automated email delivery isn't configured on this deployment yet—please click 'Open in Email App' or email acharybansi@gmail.com directly.",
    });
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
