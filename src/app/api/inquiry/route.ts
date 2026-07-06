import { NextRequest, NextResponse } from "next/server";
// import { Resend } from "resend"; // Uncomment after verifying domain on resend.com

// const resend = new Resend(process.env.RESEND_API_KEY || "re_placeholder");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      companyName,
      email,
      phone,
      country,
      productModel,
      quantity,
      message,
    } = body;

    // Basic validation
    if (!fullName || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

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

    // Send notification email to YIMU
    // Note: Resend requires a verified domain. For now, this logs the inquiry.
    // Once domain is verified on Resend, uncomment the email sending code below.

    console.log("=== NEW INQUIRY ===");
    console.log(emailContent);
    console.log("===================");

    // TODO: Uncomment after verifying your domain on https://resend.com
    // await resend.emails.send({
    //   from: "YIMU Website <noreply@yimu-energy.com>",
    //   to: "yangjiying5089@gmail.com",
    //   subject: `New Inquiry from ${fullName} - ${productModel || "Website"}`,
    //   text: emailContent,
    // });
    //
    // // Auto-reply to customer
    // await resend.emails.send({
    //   from: "YIMU Energy <noreply@yimu-energy.com>",
    //   to: email,
    //   subject: "Thank you for your inquiry - YIMU Energy",
    //   text: `Dear ${fullName},\n\nThank you for contacting YIMU Energy. We have received your inquiry and our sales team will get back to you within 24 hours.\n\nBest regards,\nYIMU Energy Team\nEmail: yangjiying5089@gmail.com\nWhatsApp: +86 18254145089`,
    // });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Inquiry error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
