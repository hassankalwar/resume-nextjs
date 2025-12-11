import { ContactDetails } from "@/components/hire-me/contact-details"
import { HireForm } from "@/components/hire-me/hire-form"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export const metadata = {
    title: "Hire Me | Ali Hassan",
    description: "Let's build something amazing together. Contact me for web development and AI projects.",
}

export default function HireMePage() {
    return (
        <div className="container mx-auto px-4 pt-36 pb-4">
            <div className="flex flex-col items-center text-center mb-16 space-y-4">
                <Badge variant="secondary" className="px-4 py-1 text-sm">
                    Available for New Projects
                </Badge>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    Let's Build Something <span className="text-primary">Amazing</span>
                </h1>
                <p className="text-muted-foreground text-lg max-w-[800px]">
                    Whether you need a stunning website, a complex web application, or an intelligent AI solution,
                    I'm here to help turn your vision into reality.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                {/* Left Column: Form */}
                <div className="space-y-8 lg:col-span-1">
                    <div className="bg-muted/30 rounded-xl p-6 border">
                        <h3 className="text-xl font-semibold mb-4">Why Work With Me?</h3>
                        <ul className="space-y-3">
                            {[
                                "Expert in Backend & Frontend",
                                "AI & Machine Learning Integration",
                                "Scalable Backend Solutions",
                                "Clean & Maintainable Code",
                                "Timely Delivery",
                                "Excellent Communication",
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                    <span className="text-sm">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>


                    <ContactDetails />
                </div>



                {/* Right Column: Why Hire Me & Contact Info */}
                <div className="lg:col-span-2">
                    <HireForm />
                </div>
            </div>
        </div>
    )
}
