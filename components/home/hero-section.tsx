"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Github, Flame } from "lucide-react"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { useEffect } from "react"

export function HeroSection() {
  // Parallax effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const windowHeight = typeof window !== "undefined" ? window.innerHeight : 1000
  const windowWidth = typeof window !== "undefined" ? window.innerWidth : 1000

  const rotateX = useSpring(useTransform(mouseY, [0, windowHeight], [10, -10]), { stiffness: 100, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [0, windowWidth], [-10, 10]), { stiffness: 100, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <section className="relative h-screen overflow-hidden text-center py-32  bg-transparent select-none">
      <div className="container mx-auto">
        {/* ✨ Hero Content */}
        <div className="relative z-10 mt-8 mx-auto max-w-3xl pt-8 pb-6">
          <h1 className="text-4xl md:text-6xl leading-tight mb-4">
            I’m <span className="text-primary font-bold">ALI HASSAN</span>
          </h1>
          <h2 className="text-4xl md:text-3xl leading-tight mb-4">
            Full-Stack Developer | AI Specialist
          </h2>

          <p className="text-muted-foreground text-lg md:text-xl mb-10">
            Building ai powered, secure, scalable, and data-driven web applications.
          </p>

          {/* 🚀 Buttons */}
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="default" className="bg-blue-600 hover:bg-blue-900 text-white" asChild>
              <Link href="/hire-me">
                <Flame className="h-5 w-5" /> Hire Me
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#portfolio">
                <Github className="h-5 w-5" /> My Projects
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

