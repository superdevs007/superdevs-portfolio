import Image from "next/image"

const members = [
  { name: "Anthony Wang", role: "Founder & CEO", description: "Leading modern software solutions and AI-powered product development.", image: "/team-alex.jpg" },
  { name: "David Chen", role: "Lead Full Stack Developer", description: "Building scalable web applications with modern engineering workflows.", image: "/team-david.jpg" },
  { name: "Sophia Lin", role: "UI/UX Designer", description: "Designing elegant digital experiences focused on usability and conversion.", image: "/team-lisa.jpg" },
]

export function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Group photo placeholder */}
        <div className="mb-12">
          <div className="relative rounded-3xl overflow-hidden shadow-lg border border-blue-100">
            <img
              src="/team-group.jpg"
              alt="SuperDevs Team"
              className="w-full h-[300px] md:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white">
                Built by Developers Who Care About Quality
              </h2>
              <p className="text-white/80 mt-2 max-w-md">
                SuperDevs collaborates with experienced developers, designers, and AI specialists focused on clean code, modern architecture, and reliable execution.
              </p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member) => (
            <div key={member.name} className="rounded-3xl border border-blue-100 bg-white/90 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden mb-4">
                <Image src={member.image} alt={member.name} width={96} height={96} className="object-cover" />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-blue-600 font-medium">{member.role}</p>
              <p className="text-muted-foreground mt-2">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
