"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Code, Brain, Globe2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"


export function AboutSection() {
  return (
    <section id="about" className="relative py-24 bg-background text-foreground">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="clearfix"
        >
          {/* 👤 Profile Image (Floated) */}
          <div className="float-none md:float-left md:mr-10 mb-8 md:mb-2 flex justify-center md:block">
            <div className="relative w-60 h-60 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <Image
                src="/images/ali.jpg" // <-- replace with your image path
                alt="Ali Hassan"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* 🧠 About Text (Wraps around) */}
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center md:text-left">About Me</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Entrepreneur & Results-oriented Full-Stack Developer with 5+ years of industry experience, including 3+ years of hands-on expertise in Python, Django, and Django REST Framework (DRF). Proven track record in building secure, scalable, and data-driven web applications. Skilled in AI/LLM integration, retrieval-augmented generation (RAG), and predictive modeling for advanced business solutions. Adept at cross-functional collaboration, API design, database optimization, and delivering impactful software tailored to client needs across legal tech, automotive, and logistics industries.
            </p>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-muted-foreground">BS in Software Engineering - 2025 | Virtual University of Pakistan</p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Certifications</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Python Core Certification | SoloLearn</Badge>
                <Badge variant="outline">SQL Certification | SoloLearn</Badge>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <SkillBadge icon={<Brain size={18} />} text="AI / Machine Learning" />
              <SkillBadge icon={<Globe2 size={18} />} text="Django / Python" />
              <SkillBadge icon={<Code size={18} />} text="Next.js / React.js" />
              <SkillBadge icon={<Code size={18} />} text="PostgreSQL / APIs" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* 💎 Reusable small component for skills */
function SkillBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-4 py-2 text-sm font-medium text-muted-foreground"
    >
      {icon}
      {text}
    </motion.div>
  )
}
