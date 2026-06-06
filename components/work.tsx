import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "@/components/icons"

const projects = [
  {
    title: "SaaS Platforms",
    description: "Scalable subscription-based software systems with modern dashboards, authentication, analytics, and automation.",
    tags: ["Next.js", "AI", "Stripe"],
    image: "/project-1.png",
  },
  {
    title: "AI-Powered Applications",
    description: "Intelligent products powered by OpenAI integrations, LLM workflows, and automation pipelines.",
    tags: ["React", "ML", "AWS"],
    image: "/project-2.png",
  },
  {
    title: "Startup MVPs",
    description: "Fast, lean MVP development focused on validation, scalability, and rapid iteration.",
    tags: ["React Native", "AI", "Security"],
    image: "/project-3.png",
  },
  {
    title: "Business Automation Systems",
    description: "Custom tools that streamline workflows, improve efficiency, and automate repetitive operations.",
    tags: ["TypeScript", "Python", "Data"],
    image: "/project-4.png",
  },
]

export function Work() {
  return (
    <section id="work" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Featured Projects
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            A selection of product categories and software systems we specialize in building for startups and growing businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative bg-muted rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent z-10" />
              <img 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-background/20 text-background border-0 backdrop-blur-sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="text-xl font-semibold text-background">{project.title}</h3>
                    <p className="text-background/80 mt-2 text-sm leading-relaxed">{project.description}</p>
                  </div>
                  <div className="shrink-0 w-10 h-10 bg-background rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-foreground" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
