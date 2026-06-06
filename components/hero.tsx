import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Brain, Layers, ShieldCheck, UsersRound } from "@/components/icons"

const features = [
  {
    icon: Brain,
    title: "Modern AI Workflows",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
  },
  {
    icon: ShieldCheck,
    title: "Production-Ready Development",
  },
  {
    icon: UsersRound,
    title: "Startup-Focused Execution",
  },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.16),transparent_40%)]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-blue-200 bg-white/90 shadow-sm text-sm text-blue-700 font-semibold mb-8">
            <Sparkles className="w-4 h-4" />
            <span>Modern, AI-Accelerated Software Studio</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] text-balance">
            Startup-Speed Software Development
            <span className="block text-blue-600 mt-2">
              Without Agency Overhead
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            SuperDevs helps startups and online businesses build scalable web applications,
            AI-powered systems, and modern digital products using streamlined workflows
            and production-ready technologies.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              nativeButton={false}
              className="h-14 px-8 text-base rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20"
              render={
                <a href="#contact" className="inline-flex items-center whitespace-nowrap">
                  Tell Us About Your Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              }
            />

            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-14 px-8 text-base rounded-xl bg-white/80"
              render={<a href="#work">View Our Work</a>}
            />
          </div>

          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl bg-white/80 backdrop-blur border border-blue-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <feature.icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-sm md:text-base">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
