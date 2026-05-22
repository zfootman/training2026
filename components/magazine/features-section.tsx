const features = [
  {
    title: "Dance Training",
    description: "Advice from a professional trainer for readers who want to practice at home."
  },
  {
    title: "Stage Controls",
    description: "How lighting, screens, sound cues, and stage effects make a concert look polished."
  },
  {
    title: "Vocal Support",
    description: "How vocalists and coaches help performers protect their voices on tour."
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-primary font-medium uppercase tracking-wider text-sm">
              Behind The Scenes
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Before the lights come on
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Every show starts before the first song. Dancers rehearse, vocalists warm up,
              stage teams test lighting controls, and trainers help performers stay ready for
              a night full of movement.
            </p>
          </div>

          <div className="space-y-6">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="p-6 bg-card border border-border rounded-lg"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
