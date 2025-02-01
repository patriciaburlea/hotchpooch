// src/app/api/contact/route.ts

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// The handler function that will process the POST request
export async function POST(req: Request) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return NextResponse.json(
      { success: false, message: "Method Not Allowed" },
      { status: 405 }
    );
  }

  try {
    // Parse the incoming JSON body
    const { name, email, text } = await req.json();
    // const sth = await req.text();
    console.log("data", name, email, text);

    // SMTP Transporter Setup
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", // Change for your SMTP provider
      port: 587, // Use 465 for SSL, 587 for TLS (TLS is more secure)
      secure: false,
      auth: {
        user: process.env.EMAIL_USER, // Set this in .env.local
        pass: process.env.EMAIL_PASS, // Use App Password if using Gmail
      },
    });

    // Send the email
    await transporter.sendMail({
      from: `"Hotchpooch" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Your receiving email
      subject: `New Contact Form Submission from ${name}`,
      text: text,
      replyTo: `${name} <${email}>`,
    });

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Email sent successfully!",
    });
  } catch (error) {
    console.error("Error sending email:", error);
    // Return error response
    return NextResponse.json({
      success: false,
      message: "Error sending email.",
    });
  }
}
