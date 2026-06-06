export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wider">
              About SuperDevs
            </p>

            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
              Built for Startups That Move Fast
            </h2>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              SuperDevs was created to help startups and modern businesses launch scalable
              software products without the overhead of traditional agencies.
            </p>

            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              We combine modern engineering practices, AI-accelerated workflows,
              and product-focused execution to build reliable digital products faster.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-3xl border bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To help startups and founders launch high-quality software products using
                modern development workflows and scalable systems.
              </p>
            </div>

            <div className="rounded-3xl border bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To build a modern software studio where lean teams and intelligent systems
                create exceptional digital products together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
