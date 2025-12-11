"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { sendEmail } from "@/app/actions"

const formSchema = z.object({
    name: z.string().min(2, { message: "Name is required." }),
    email: z.string().email({ message: "Invalid email address." }),
    projectType: z.string().min(1, { message: "Please select a project type." }),
    budget: z.string().optional(),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
})

export function HireForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        trigger,
    } = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true)

        const formData = new FormData()
        formData.append("name", values.name)
        formData.append("email", values.email)
        formData.append("message", values.message)
        if (values.projectType) formData.append("projectType", values.projectType)
        if (values.budget) formData.append("budget", values.budget)

        const result = await sendEmail(null, formData)

        setIsSubmitting(false)

        if (result.success) {
            reset()
            alert(result.message)
        } else {
            alert(result.message)
        }
    }

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Tell Me About Your Project</CardTitle>
                <CardDescription>
                    Fill out the form below and I'll get back to you within 24 hours.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                placeholder="John Doe"
                                {...register("name")}
                                className={errors.name ? "border-destructive" : ""}
                            />
                            {errors.name && (
                                <p className="text-sm text-destructive">{errors.name.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="john@example.com"
                                {...register("email")}
                                className={errors.email ? "border-destructive" : ""}
                            />
                            {errors.email && (
                                <p className="text-sm text-destructive">{errors.email.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="projectType">Project Type</Label>
                            <Select
                                onValueChange={(value) => {
                                    setValue("projectType", value)
                                    trigger("projectType")
                                }}
                            >
                                <SelectTrigger id="projectType" className={errors.projectType ? "border-destructive" : ""}>
                                    <SelectValue placeholder="Select Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="web-dev">Web Development</SelectItem>
                                    <SelectItem value="ai-ml">AI / Machine Learning</SelectItem>
                                    <SelectItem value="consulting">Consulting</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.projectType && (
                                <p className="text-sm text-destructive">
                                    {errors.projectType.message}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="budget">Budget (Optional)</Label>
                            <Select
                                onValueChange={(value) => setValue("budget", value)}
                            >
                                <SelectTrigger id="budget">
                                    <SelectValue placeholder="Select Budget" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="<1k">Less than $1k</SelectItem>
                                    <SelectItem value="1k-5k">$1k - $5k</SelectItem>
                                    <SelectItem value="5k-10k">$5k - $10k</SelectItem>
                                    <SelectItem value=">10k">More than $10k</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="message">Project Details</Label>
                        <Textarea
                            id="message"
                            placeholder="Describe your project goals, timeline, and any specific requirements..."
                            className={`min-h-[150px] ${errors.message ? "border-destructive" : ""
                                }`}
                            {...register("message")}
                        />
                        {errors.message && (
                            <p className="text-sm text-destructive">{errors.message.message}</p>
                        )}
                    </div>

                    <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Sending Inquiry...
                            </>
                        ) : (
                            <>
                                <Send className="mr-2 h-4 w-4" />
                                Send Inquiry
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
