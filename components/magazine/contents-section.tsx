import Link from "next/link"

const contents = [
  {
    page: "03",
    title: "Upcoming Concerts",
    description: "Tour dates, locations, start times, and estimated ticket pricing.",
    href: "#tour"
  },
  {
    page: "08",
    title: "Get To Know",
    description: "Spotlights inspired by Usher, Chloe Bailey, The Weeknd, and more performers.",
    href: "#artists"
  },
  {
    page: "09",
    title: "Autographs",
    description: "Meet-and-greet moments for posters, merch, and fan memories.",
    href: "#autographs"
  },
  {
    page: "13",
    title: "Q&A Interview",
    description: "Questions from readers during meet-and-greets or through social media.",
    href: "#features"
  },
  {
    page: "20",
    title: "Top 10 Songs",
    description: "A listening list built around favorite artists and concert energy.",
    href: "#songs"
  }
]

export function ContentsSection() {
  return (
    <section id="contents" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Issue Guide
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Contents
          </h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {contents.map((item) => (
            <Link
              key={item.page}
              href={item.href}
              className="group p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors"
            >
              <span className="text-primary font-mono text-sm">{item.page}</span>
              <h3 className="text-xl font-semibold text-foreground mt-2 mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
