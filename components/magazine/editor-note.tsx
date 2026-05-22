export function EditorNote() {
  return (
    <section id="editor" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
              Letter From The Editor
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Welcome to the show.
            </h2>
          </div>
          <p className="text-muted-foreground leading-relaxed text-lg">
            This magazine was created for readers who love music, dancing, and the feeling of
            being surrounded by concert energy. If readers cannot find what they need right away,
            the issue guide points them toward tickets, interviews, autographs, and behind-the-scenes
            stories. The goal is to make concert information easy, exciting, and accessible.
          </p>
        </div>
      </div>
    </section>
  )
}
