"use server"

import nodemailer from "nodemailer"
import { z } from "zod"

const formSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    message: z.string().min(10),
    projectType: z.string().optional(),
    budget: z.string().optional(),
})

export async function sendEmail(prevState: any, formData: FormData) {
    const validatedFields = formSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
        projectType: formData.get("projectType"),
        budget: formData.get("budget"),
    })

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Invalid form data. Please check your inputs.",
            errors: validatedFields.error.flatten().fieldErrors,
        }
    }

    const { name, email, message, projectType, budget } = validatedFields.data

    // Check for environment variables
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
        console.error("Missing GMAIL_USER or GMAIL_PASS environment variables")
        return {
            success: false,
            message: "Server configuration error: Email credentials missing.",
        }
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS,
        },
    })

    try {
        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: "ahassanmalik3@gmail.com",
            subject: `New Inquiry from ${name} - ${projectType || "General Contact"}`,
            text: `
        Name: ${name}
        Email: ${email}
        Project Type: ${projectType || "N/A"}
        Budget: ${budget || "N/A"}
        
        Message:
        ${message}
      `,
            html: `
        <h3>New Inquiry Received</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Project Type:</strong> ${projectType || "N/A"}</p>
        <p><strong>Budget:</strong> ${budget || "N/A"}</p>
        <br/>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
        })

        return {
            success: true,
            message: "Email sent successfully!",
        }
    } catch (error) {
        console.error("Error sending email:", error)
        return {
            success: false,
            message: "Failed to send email. Please try again later.",
        }
    }
}
