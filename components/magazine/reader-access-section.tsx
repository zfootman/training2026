"use client"

import { useState } from "react"

export function ReaderAccessSection() {
  const [email, setEmail] = useState("")
  const [question, setQuestion] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setQuestion("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="reader-access" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Reader Access
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Meet, ask, and remember
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <article id="autographs" className="p-6 bg-card border border-border rounded-lg">
            <h3 className="text-xl font-semibold text-foreground mb-4">Autographs</h3>
            <p className="text-muted-foreground leading-relaxed">
              Fans can get posters or merchandise signed during selected meet-and-greet events.
              Autograph pricing starts at $20 or more depending on the event.
            </p>
          </article>

          <article className="p-6 bg-card border border-border rounded-lg">
            <h3 className="text-xl font-semibold text-foreground mb-4">Q&A Interview</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Submit a question about music, choreography, touring, or favorite songs. The artist
              can answer during the meet-and-greet or through social media.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@example.com"
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              
              <div>
                <label htmlFor="question" className="block text-sm font-medium text-foreground mb-2">
                  Question
                </label>
                <textarea
                  id="question"
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="What would you ask?"
                  required
                  className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>
              
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                {submitted ? "Question Submitted!" : "Submit Question"}
              </button>
            </form>
          </article>
        </div>
      </div>
    </section>
  )
}
