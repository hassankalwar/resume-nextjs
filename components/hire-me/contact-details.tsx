"use client"

import { Mail, Phone, MessageCircle, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { useState } from "react"
import { cn } from "@/lib/utils"

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "ali@cyberbeak.com", // Replace with actual email
        href: "mailto:ali@cyberbeak.com",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+92 345 1736383", // Replace with actual phone
        href: "tel:+923451736383",
    },
    {
        icon: MessageCircle,
        label: "WhatsApp",
        value: "+92 345 1736383", // Replace with actual WhatsApp
        href: "https://wa.me/923451736383",
    },
]

export function ContactDetails() {
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text)
        setCopiedIndex(index)
        setTimeout(() => setCopiedIndex(null), 2000)
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                    Feel free to reach out directly via any of these channels.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {contactInfo.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-lg border bg-card text-card-foreground shadow-sm"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-2 rounded-full bg-primary/10 text-primary">
                                <item.icon className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    {item.label}
                                </p>
                                <a
                                    href={item.href}
                                    className="text-base font-semibold hover:underline"
                                >
                                    {item.value}
                                </a>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => copyToClipboard(item.value, index)}
                            className="shrink-0"
                        >
                            {copiedIndex === index ? (
                                <Check className="h-4 w-4 text-green-500" />
                            ) : (
                                <Copy className="h-4 w-4" />
                            )}
                            <span className="sr-only">Copy {item.label}</span>
                        </Button>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
