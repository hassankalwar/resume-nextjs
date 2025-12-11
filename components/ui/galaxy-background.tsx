"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function GalaxyBackground() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    return (
        <div className="fixed inset-0 -z-50 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0a0a] to-black overflow-hidden pointer-events-none">

            {/* Rotating Galaxy Container - Large enough to cover screen during rotation */}
            <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vmax] h-[200vmax]"
                animate={{ rotate: 360 }}
                transition={{
                    duration: 150, // Very slow rotation
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {/* Stars Layer 1 (Small, Slow) */}
                {Array.from({ length: 100 }).map((_, i) => (
                    <motion.div
                        key={`star-1-${i}`}
                        className="absolute bg-white rounded-full opacity-20"
                        initial={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            scale: Math.random() * 0.5 + 0.5,
                        }}
                        style={{
                            width: `${Math.random() * 2 + 1}px`,
                            height: `${Math.random() * 2 + 1}px`,
                        }}
                        animate={{
                            opacity: [0.2, 0.5, 0.2],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}

                {/* Stars Layer 2 (Medium, Twinkling) */}
                {Array.from({ length: 50 }).map((_, i) => (
                    <motion.div
                        key={`star-2-${i}`}
                        className="absolute bg-blue-200 rounded-full opacity-30 shadow-[0_0_2px_#fff]"
                        initial={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        style={{
                            width: `${Math.random() * 3 + 2}px`,
                            height: `${Math.random() * 3 + 2}px`,
                        }}
                        animate={{
                            opacity: [0.3, 0.8, 0.3],
                            boxShadow: ["0 0 2px #fff", "0 0 8px #fff", "0 0 2px #fff"],
                        }}
                        transition={{
                            duration: Math.random() * 4 + 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 2,
                        }}
                    />
                ))}

                {/* Nebula / Glow Effects inside rotation for cohesive movement */}
                <div className="absolute top-1/3 left-1/3 w-[40rem] h-[40rem] bg-purple-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/3 right-1/3 w-[40rem] h-[40rem] bg-blue-900/10 rounded-full blur-[120px]" />

            </motion.div>

            {/* Static Center Glow (Optional, keeps focus in center) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] opacity-50" />
        </div>
    )
}
