"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
    {
        company: "Cyber Beak Ltd.",
        role: "Python / AI Engineer",
        period: "Jan 2023 – Present",
        description:
            "Built and deployed AI-powered systems using RAG, embeddings, ANN, and OpenAI/DeepSeek APIs.Leading full-stack development team and building technical strategy for enterprise-grade software solutions. Integrated LLM-based automation into enterprise platforms (document processing, Q&A, prediction). Designed and deployed scalable Django architectures, built modular APIs, and integrated LLMs (OpenAI, DeepSeek) for automation, predictions, and workflow intelligence. Oversaw CI/CD pipelines, DevOps processes, and product delivery for global clients.",
        skills: ["Python", "Django", "DRF", "React.js", "Next.js", "ML Models", "LLMs", "RAG", "Docker", "Kubernetes", "Git", "GitHub", "CI/CD", "Redis", "Celery", "Websockets", "Jenkins", "Nginx"],
    },
    {
        company: "Invogue Solutions",
        role: "Python Developer",
        period: "Feb 2020 – March 2022",
        description:
            "Developed robust backend systems using Python and Django/DRF for business automation platforms. Built REST APIs, optimized database performance, and contributed to full-cycle development of web applications. Delivered secure, scalable solutions for business clients with high performance requirements. Collaborated closely with UI/UX and frontend teams (React/Next.js). Managed hosting environments, MySQL databases, and cPanel deployment workflows. Implemented CI/CD pipelines, Git version control, and GitHub integration.",
        skills: ["Python", "Django", "DRF", "React.js", "Next.js", "HTML/CSS", "JavaScript", "Bootstrap", "Git", "GitHub", "CI/CD", "cPanel", "MySQL"],
    },
    {
        company: "Maalik Creative Engineers",
        role: "Web Developer",
        period: "May 2018 – Jan 2020",
        description:
            "Started as WordPress Developer (ACF, Elementor Pro, custom themes). Built custom picxel perfect WordPress websites by following the Figma/Adobe XD designs. Improved website performance, SEO, and database efficiency. Successfully transitioned into Python/Django development by 2021. Developed REST APIs, optimized database performance, and contributed to full-cycle development of web applications. Worked on UI/UX implementation, Laravel modules, plugin customization, and website performance optimization. Managed hosting environments, MySQL databases, and cPanel deployment workflows.",
        skills: ["PHP", "WordPress", "Python", "Django", "PostgreSQL", "HTML/CSS", "JavaScript", "Bootstrap", "cPanel", "MySQL"],
    },

]

export function ExperienceSection() {
    return (
        <section id="experience" className="container py-24 sm:py-32">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">
                Work Experience
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {experiences.map((exp, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader>
                            <div className="flex justify-between items-start mb-2">
                                <CardTitle className="text-xl font-bold">{exp.role}</CardTitle>
                                <Badge variant="secondary">{exp.period}</Badge>
                            </div>
                            <CardDescription className="text-lg font-semibold text-primary">
                                {exp.company}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col gap-4">
                            <p className="text-muted-foreground flex-1">{exp.description}</p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {exp.skills.map((skill) => (
                                    <Badge key={skill} variant="outline">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
