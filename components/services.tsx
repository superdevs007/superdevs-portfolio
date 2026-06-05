import { Card, CardContent } from "@/components/ui/card"
import { Globe, Brain, Smartphone, Palette, Zap, Shield } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom websites built with modern technologies like Next.js, React, and TypeScript for optimal performance.",
  },
  {
    icon: Brain,
    title: "AI Integration",
    description: "Leverage the power of artificial intelligence to automate processes and enhance user experiences.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Pixel-perfect designs that look stunning on every device, from mobile phones to large displays.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that combines aesthetics with functionality for intuitive interfaces.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast load times and smooth interactions to keep your users engaged.",
  },
  {
    icon: Shield,
    title: "Security & Reliability",
    description: "Enterprise-grade security practices to protect your data and ensure 99.9% uptime.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            End-to-end solutions tailored to your business needs. We combine technical 
            expertise with creative vision to deliver exceptional results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-foreground rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
