import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const inquirySchema = z.object({
  fullName: z.string().min(2),
  companyName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(6),
  country: z.string().optional(),
  productModel: z.string().optional(),
  quantity: z.string().optional(),
  message: z.string().min(10),
  agreePrivacy: z.literal(true),
  turnstileToken: z.string().optional(),
});

async function verifyTurnstile(token?: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return true;
  }

  if (!token) {
    return false;
  }

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({
      secret,
      response: token,
    }),
  });

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export async function POST(request: NextRequest) {
  try {
    const parsed = inquirySchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid inquiry data", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const isHuman = await verifyTurnstile(parsed.data.turnstileToken);

    if (!isHuman) {
      return NextResponse.json(
        { error: "Security verification failed" },
        { status: 403 }
      );
    }

    const {
      fullName,
      companyName,
      email,
      phone,
      country,
      productModel,
      quantity,
      message,
    } = parsed.data;

    const emailContent = `
New Inquiry from YIMU Website
==============================

Name: ${fullName}
Company: ${companyName || "N/A"}
Email: ${email}
Phone/WhatsApp: ${phone}
Country: ${country || "N/A"}
Product Model: ${productModel || "N/A"}
Quantity: ${quantity || "N/A"}

Message:
${message}
    `.trim();

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.INQUIRY_TO_EMAIL || "yangjiying5089@gmail.com";
    const fromEmail = process.env.INQUIRY_FROM_EMAIL || "YIMU Website <noreply@yimu-energy.com>";

    if (apiKey) {
      const resend = new Resend(apiKey);

      await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `New Inquiry from ${fullName} - ${productModel || "YIMU Website"}`,
        text: emailContent,
      });

      await resend.emails.send({
        from: fromEmail,
        to: email,
        subject: "Thank you for your inquiry - YIMU Energy",
        text: `Dear ${fullName},

Thank you for contacting YIMU Energy. We have received your inquiry and our sales team will get back to you within 24 hours.

Best regards,
YIMU Energy Team
Email: ${toEmail}
WhatsApp: +86 18254145089`,
      });
    } else {
      console.log("=== NEW INQUIRY ===");
      console.log(emailContent);
      console.log("===================");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Inquiry error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
