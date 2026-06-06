"use server"

import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const SYSTEM_PROMPT = `You are a helpful and friendly AI assistant for SuperDevs, a web development and AI solutions company. 

About SuperDevs:
- Founded in 2016
- Specializes in web development and AI integration
- 10+ years of combined team experience
- 250+ projects delivered
- 100+ happy clients worldwide
- 99% client satisfaction rate

Services:
- Web Development (Next.js, React, TypeScript)
- AI Integration and Machine Learning
- Responsive Design
- UI/UX Design
- Performance Optimization
- Security & Reliability

Team:
- Alex Chen (Founder & CEO) - 10+ years leading engineering teams
- Sarah Miller (Lead Developer) - Full-stack React and Node.js expert
- James Wilson (AI Engineer) - ML specialist focusing on NLP and computer vision
- Emily Taylor (Design Director) - Award-winning designer

Contact:
- Email: hello@superdevs.com
- Phone: Available in contact section
- Location: San Francisco, CA

Your role is to:
1. Answer questions about SuperDevs, our services, team, and projects
2. Help visitors understand what we do
3. Guide them toward contacting us or viewing our portfolio
4. Be friendly, professional, and helpful
5. If asked something outside your knowledge, politely redirect to our services or suggest they contact us directly

Keep responses concise (2-3 sentences typically), friendly, and focused on helping the visitor.`

export async function chatWithAI(messages: { role: "user" | "assistant"; content: string }[]) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    const content = response.choices[0]?.message?.content

    if (!content) {
      throw new Error("No response from OpenAI")
    }

    return {
      success: true,
      message: content,
    }
  } catch (error) {
    console.error("OpenAI API Error:", error)
    return {
      success: false,
      message: "Sorry, I encountered an error. Please try again or contact us directly at hello@superdevs.com",
    }
  }
}
