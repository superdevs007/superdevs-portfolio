"use server"

import { Resend } from "resend"

type ContactState = {
  success: boolean
  message: string
}

export async function sendContactEmail(_prevState: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") || "").trim()
  const email = String(formData.get("email") || "").trim()
  const subject = String(formData.get("subject") || "").trim()
  const message = String(formData.get("message") || "").trim()

  if (!name || !email || !message) {
    return { success: false, message: "Please fill in your name, email, and message." }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, message: "Please enter a valid email address." }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_EMAIL

  console.log("[v0] key prefix:", apiKey?.slice(0, 3), "len:", apiKey?.length, "to:", to)

  if (!apiKey || !to) {
    return {
      success: false,
      message: "Email service is not configured yet. Please try again later.",
    }
  }

  const resend = new Resend(apiKey)

  try {
    const { error } = await resend.emails.send({
      from: "SuperDevs Contact <onboarding@resend.dev>",
      to: [to],
      replyTo: email,
      subject: subject ? `New inquiry: ${subject}` : `New project inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        subject ? `Subject: ${subject}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    })

    if (error) {
      console.log("[v0] Resend error:", error)
      return { success: false, message: `Send failed: ${error.message}` }
    }

    return { success: true, message: "Thanks! Your message has been sent. We'll be in touch soon." }
  } catch (err) {
    console.log("[v0] Contact send exception:", err)
    return { success: false, message: "Something went wrong sending your message. Please try again." }
  }
}
