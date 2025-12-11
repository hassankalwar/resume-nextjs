import { projects } from "@/lib/projects"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface ProjectPageProps {
    params: {
        slug: string
    }
}

// This is required for static site generation with dynamic routes
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }))
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    // Await params in Next.js 15+ (and good practice in 14)
    const { slug } = await params
    const project = projects.find((p) => p.slug === slug)

    if (!project) {
        notFound()
    }

    return (
        <div className="container mx-auto py-24 px-6 md:px-12">
            <Button variant="ghost" asChild className="mb-8">
                <Link href="/projects">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
                </Link>
            </Button>

            <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        {project.description}
                    </p>

                    {project.technologies && (
                        <div className="space-y-3">
                            <h3 className="text-lg font-semibold">Technologies Used</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <Badge key={tech} variant="secondary">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg border border-border/50">
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                {project.challenges && (
                    <div className="bg-card p-8 rounded-xl border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">The Challenge</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            {project.challenges}
                        </p>
                    </div>
                )}

                {project.solutions && (
                    <div className="bg-card p-8 rounded-xl border border-border/50">
                        <h2 className="text-2xl font-bold mb-4">The Solution</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            {project.solutions}
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
