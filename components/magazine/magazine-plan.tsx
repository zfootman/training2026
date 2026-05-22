export function MagazinePlan() {
  return (
    <section className="py-20 border-b border-border" aria-label="Magazine plan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <article className="space-y-4">
            <p className="text-primary font-medium uppercase tracking-wider text-sm">
              Publisher
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Built for a major media audience
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The assignment plan names a large magazine company as the publishing chain and positions
              the magazine for a wide entertainment audience. The site keeps that professional magazine
              feeling with a polished cover, regular sections, and clear reader navigation.
            </p>
          </article>
          
          <article className="space-y-4">
            <p className="text-primary font-medium uppercase tracking-wider text-sm">
              Publication Details
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Digital and print
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The magazine is monthly, free to read, and available online or in print. Readers can sign
              in with email when they want ticket updates, but the main concert information stays easy
              to reach without a subscription fee.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
