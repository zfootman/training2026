"use client"

import { useState } from "react"

const concerts = [
  {
    id: 1,
    city: "new-york",
    month: "Jun",
    day: "14",
    title: "Glow Stage Live",
    venue: "Madison Square Garden, New York - 8:00 PM",
    price: "$55+"
  },
  {
    id: 2,
    city: "atlanta",
    month: "Jul",
    day: "02",
    title: "Rhythm Night",
    venue: "State Farm Arena, Atlanta - 7:30 PM",
    price: "$48+"
  },
  {
    id: 3,
    city: "chicago",
    month: "Aug",
    day: "19",
    title: "Move With The Music",
    venue: "United Center, Chicago - 8:30 PM",
    price: "$62+"
  }
]

const cities = [
  { id: "all", label: "All" },
  { id: "new-york", label: "New York" },
  { id: "atlanta", label: "Atlanta" },
  { id: "chicago", label: "Chicago" }
]

export function TourSection() {
  const [activeCity, setActiveCity] = useState("all")

  const filteredConcerts = activeCity === "all"
    ? concerts
    : concerts.filter((concert) => concert.city === activeCity)

  return (
    <section id="tour" className="py-20 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Tour Board
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Upcoming Concerts
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" aria-label="Concert filters">
          {cities.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => setActiveCity(city.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCity === city.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {city.label}
            </button>
          ))}
        </div>

        <div className="space-y-4 mb-8">
          {filteredConcerts.map((concert) => (
            <article
              key={concert.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-card border border-border rounded-lg"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-secondary rounded-lg shrink-0">
                <div className="text-center">
                  <span className="text-xs text-muted-foreground uppercase">{concert.month}</span>
                  <strong className="block text-2xl font-bold text-foreground">{concert.day}</strong>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{concert.title}</h3>
                <p className="text-muted-foreground text-sm">{concert.venue}</p>
              </div>
              <strong className="text-primary text-lg font-semibold">{concert.price}</strong>
            </article>
          ))}
        </div>

        <a
          href="https://www.ticketmaster.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
        >
          Check current tickets on Ticketmaster
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </section>
  )
}
