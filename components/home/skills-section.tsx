"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const skills = {
    Backend: ["Python", "Django", "DRF", "Flask", "FastAPI", "Redis", "Celery", "WebSockets", "SQL", "MySQL", "PostgreSQL", "SQL Server"],
    "Frontend": ["React.js", "Next.js", "Redux", "Material UI", "Ant Design", "Shadcn UI", "Tailwind CSS", "HTML/CSS", "JavaScript", "Bootstrap", "WordPress",],
    "AI/ML Expertise": ["ML Models", "LLMs", "NLP", "RAG", "Neural Networks", "Prediction", "Document AI", "Data Analysis", "Data Viz"],
    "DevOps & Tools": ["Docker", "Kubernetes", "Git", "GitHub Actions", "CI/CD", "Jenkins", "Nginx", "PostgreSQL", "MySQL", "SQL Server", "Cursor ai", "Antigravity"],
}

export function SkillsSection() {
    return (
        <section id="skills" className="container pb-24 bg-transparent">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-12 text-center">
                Technical Skills
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {Object.entries(skills).map(([category, items]) => (
                    <Card key={category} className="h-full">
                        <CardHeader>
                            <CardTitle className="text-center">{category}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap justify-center gap-2">
                            {items.map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-sm py-1">
                                    {skill}
                                </Badge>
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
