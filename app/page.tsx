import { Process } from "@/components/process"
import { Team } from "@/components/team"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Work } from "@/components/work"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { AIChatBot } from "@/components/ai-chatbot"

export default function Page() {
  return (
    <>
      <AnimatedBackground />
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <About />
        <Team />
        <Process />
        <Contact />
      </main>
      <Footer />
      <AIChatBot />
    </>
  )
}
