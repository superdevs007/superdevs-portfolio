const steps = [
  "Discovery & Planning",
  "Focused Development",
  "Review & Optimization",
  "Launch & Support",
]

export function Process() {
  return (
    <section id="process" className="py-24 bg-blue-50/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            How We Work
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">
            How We Work
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-3xl border border-blue-100 bg-white/90 p-8 shadow-sm text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl mb-6">
                {index + 1}
              </div>

              <h3 className="text-xl font-bold">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
