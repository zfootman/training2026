import Image from "next/image"

export function CoverSection() {
  return (
    <section id="cover" className="relative min-h-screen flex items-end pb-16 pt-32">
      <Image
        src="/images/concert-hero.jpg"
        alt="Singer performing on stage under colorful concert lights"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Monthly concert magazine
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            Let Music Move You
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
            A digital and print magazine for adults who want concert news, artist stories,
            ticket details, meet-and-greets, and the energy of live music.
          </p>
          <div className="flex flex-wrap gap-4 text-sm" aria-label="Issue details">
            <span className="px-4 py-2 bg-secondary rounded-full text-secondary-foreground">Issue 01</span>
            <span className="px-4 py-2 bg-secondary rounded-full text-secondary-foreground">Ages 18-50</span>
            <span className="px-4 py-2 bg-secondary rounded-full text-secondary-foreground">Free monthly access</span>
          </div>
        </div>
      </div>
    </section>
  )
}
