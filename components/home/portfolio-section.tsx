"use client"

import Image from "next/image"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Files } from "lucide-react"

import { projects } from "@/lib/projects"
import Link from "next/link"

export function PortfolioSection() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleWheel = (e: React.WheelEvent) => {
    const container = scrollRef.current
    if (!container) return

    const atTop = container.scrollTop === 0
    const atBottom =
      container.scrollHeight - container.scrollTop === container.clientHeight

    // Scroll up but at top → prevent page scroll
    if (e.deltaY < 0 && atTop) {
      e.preventDefault()
    }

    // Scroll down but at bottom → prevent page scroll
    if (e.deltaY > 0 && atBottom) {
      e.preventDefault()
    }
  }

  return (
    <section className="relative bg-background py-24" id="portfolio">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row gap-12 items-start">
        {/* Left Column - Text */}
        <div className="flex-1 sticky top-24 self-start">
          <h2 className="text-4xl font-bold mb-4">
            My <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Explore a collection of my top full-stack and AI projects built with
            modern tools. You can scroll through my work on the right.
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
            <Link href="/projects">
              <Files className="h-5 w-5 mr-2" /> View All Projects
            </Link>
          </Button>
        </div>

        {/* Right Column - Scrollable Projects */}
        <div
          ref={scrollRef}
          onWheel={handleWheel}
          className="flex-1"
        >
          {projects.map((project) => (
            <Link href={`/projects/${project.slug}`} key={project.id} className="block mb-10 group">
              <div className="relative w-full h-72 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-semibold mt-4 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-muted-foreground text-sm">{project.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
