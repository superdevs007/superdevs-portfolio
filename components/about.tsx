import { Separator } from "@/components/ui/separator"

const team = [
  {
    name: "Alex Chen",
    role: "Founder & CEO",
    bio: "10+ years leading engineering teams at top tech companies.",
    image: "/team-alex.png",
  },
  {
    name: "Sarah Miller",
    role: "Lead Developer",
    bio: "Full-stack expert specializing in React and Node.js ecosystems.",
    image: "/team-sarah.png",
  },
  {
    name: "James Wilson",
    role: "AI Engineer",
    bio: "Machine learning specialist with a focus on NLP and computer vision.",
    image: "/team-james.png",
  },
  {
    name: "Emily Taylor",
    role: "Design Director",
    bio: "Award-winning designer passionate about user-centered solutions.",
    image: "/team-emily.png",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              About SuperDevs
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Founded in 2016, SuperDevs has grown from a small startup to a trusted 
              partner for businesses worldwide. We believe in the power of technology 
              to transform ideas into impactful digital experiences.
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Our team combines deep technical expertise with creative problem-solving 
              to deliver solutions that not only meet but exceed expectations. We stay 
              at the forefront of web development and AI innovation.
            </p>

            <Separator className="my-8" />

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-2">Our Mission</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  To empower businesses with cutting-edge technology solutions that 
                  drive growth and innovation.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Our Vision</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  To be the global leader in AI-powered web development, shaping the 
                  future of digital experiences.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-8">Meet the Team</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {team.map((member) => (
                <div key={member.name} className="bg-background rounded-xl p-5 shadow-sm">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-16 h-16 rounded-full mb-4 object-cover"
                  />
                  <h4 className="font-semibold">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
