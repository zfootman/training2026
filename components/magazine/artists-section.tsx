const artists = [
  {
    name: "Usher",
    description: "Performance style, dance history, and songs that keep the crowd moving."
  },
  {
    name: "Chloe Bailey",
    description: "Vocal moments, stage confidence, and behind-the-scenes creative preparation."
  },
  {
    name: "The Weeknd",
    description: "Show design, atmosphere, and favorite tracks from the back catalog."
  }
]

export function ArtistsSection() {
  return (
    <section id="artists" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Artist Desk
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Get to know the performers
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {artists.map((artist) => (
            <article
              key={artist.name}
              className="p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors"
            >
              <h3 className="text-xl font-semibold text-foreground mb-3">{artist.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{artist.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
