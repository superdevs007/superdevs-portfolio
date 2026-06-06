import Image from "next/image"

const members = [
  { name: "Anthony Wang", role: "Founder & CEO", description: "Leading modern software solutions and AI-powered product development.", image: "/team/placeholder.jpg" },
  { name: "David Chen", role: "Lead Full Stack Developer", description: "Building scalable web applications with modern engineering workflows.", image: "/team/placeholder.jpg" },
  { name: "Sophia Lin", role: "UI/UX Designer", description: "Designing elegant digital experiences focused on usability and conversion.", image: "/team/placeholder.jpg" },
]

export function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Group photo placeholder */}
        <div className="mb-12">
          <Image src="/team/placeholder.jpg" alt="Our Team" width={1000} height={400} className="mx-auto rounded-3xl shadow-lg object-cover" />
        </div>

        <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          A focused group of engineers, designers, and product specialists helping
          startups launch modern digital products faster.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member) => (
            <div key={member.name} className="rounded-3xl border p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden mb-4">
                <Image src={member.image} alt={member.name} width={96} height={96} className="object-cover" />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-primary font-medium">{member.role}</p>
              <p className="text-muted-foreground mt-2">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
