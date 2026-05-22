const songs = [
  "Blinding Lights",
  "Yeah!",
  "Have Mercy",
  "U Got It Bad",
  "Save Your Tears",
  "Do It",
  "Burn",
  "Can I",
  "Earned It",
  "Good Kisser"
]

export function SongsSection() {
  return (
    <section id="songs" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <p className="text-primary font-medium uppercase tracking-wider text-sm">
              Playlist
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Top 10 greatest songs
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              A sample listening list for the magazine issue, inspired by artists who bring strong
              vocals, movement, and concert atmosphere.
            </p>
          </div>

          <ol className="space-y-3">
            {songs.map((song, index) => (
              <li
                key={song}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary transition-colors"
              >
                <span className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground font-bold text-sm rounded-full">
                  {index + 1}
                </span>
                <span className="text-foreground font-medium">{song}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
