import { Card, CardContent } from "@/components/ui/card"
import { Globe2, Brain, Palette, Layers, ShieldCheck, Cpu } from "@/components/icons"

const services = [
  {
    icon: Globe2,
    title: "Frontend Development",
    description: "Modern web applications using Next.js, React, TypeScript, and Tailwind CSS.",
  },
  {
    icon: Brain,
    title: "Backend & Infrastructure",
    description: "Scalable APIs, databases, authentication systems, and cloud infrastructure.",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description: "OpenAI integrations, automation pipelines, and AI-powered workflows.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Clean, conversion-focused interfaces designed for modern products.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    description: "Maintainable systems designed for growth, performance, and reliability.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Engineering",
    description: "Production-ready workflows with testing and optimized development standards.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-blue-50/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Our Core Services
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
            We Build Modern Digital Products
          </h2>

          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Fast, scalable, and production-ready software solutions for startups and growing businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="border border-blue-100 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/90"
            >
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-blue-600" />
                </div>

                <h3 className="text-xl font-bold mb-3">{service.title}</h3>

                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
