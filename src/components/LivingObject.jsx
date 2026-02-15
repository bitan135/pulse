import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePulseStore } from '../store/pulseStore'

const LivingObject = () => {
    // We'll use local state to trigger re-renders or drive complex animations if needed,
    // but Framer Motion handles most.
    // We subscribe to the store's derived state.
    const actions = usePulseStore(state => state.actions)

    // Get last 15 actions for the "Aura" (increased from 5)
    const recentActions = [...actions].reverse().slice(0, 15)

    // Calculate total energy for the core
    const recentCount = actions.filter(a => Date.now() - a.timestamp < 86400000).length
    const energy = Math.min(recentCount / 8, 1)
    const baseScale = 0.8 + (energy * 0.4)
    const pulseSpeed = 4 - (energy * 3)

    // Dynamic core color: average or dominant color, or just white/neutral that reflects
    // For now, let's keep the core neutral but glowing

    // Helper to get color from action type
    const getActionColor = (type) => {
        // We utilize the helper logic here (or import from constants if available)
        // Re-using the local map for safety as before
        const colors = {
            work: 'hsl(190, 90%, 50%)',
            study: 'hsl(45, 90%, 60%)',
            exercise: 'hsl(140, 80%, 50%)',
            trade: 'hsl(270, 80%, 60%)',
            connect: 'hsl(330, 80%, 60%)',
            rest: 'hsl(220, 60%, 70%)',
            build: 'hsl(20, 90%, 60%)'
        }
        return colors[type] || 'hsl(0, 0%, 100%)'
    }

    return (
        <div className="relative w-64 h-64 flex items-center justify-center">
            {/* SVG Container for Gooey Filter */}
            <svg className="absolute w-0 h-0">
                <defs>
                    <filter id="goo">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </defs>
            </svg>

            {/* The Organic Blobs */}
            <div className="w-full h-full relative flex items-center justify-center" style={{ filter: 'url(#goo)' }}>

                {/* Core Object */}
                <motion.div
                    className="absolute z-30 w-32 h-32 rounded-full bg-white opacity-90 blur-sm mix-blend-screen"
                    animate={{
                        scale: [baseScale, baseScale * 1.05, baseScale],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: pulseSpeed * 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,1), rgba(255,255,255,0.8))`
                    }}
                />

                {/* Aura Layers (Recent Actions) */}
                {recentActions.length === 0 && (
                    // Idle State Ghost
                    <motion.div
                        className="absolute w-24 h-24 rounded-full bg-blue-100/20 blur-md"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                )}

                {recentActions.map((action, i) => {
                    // Golden Angle limit distribution
                    const angle = i * 137.5 * (Math.PI / 180)
                    const radius = 40 + (i * 2) // Slowly spiral out slightly

                    return (
                        <motion.div
                            key={action.id} // Use unique ID of the action instance
                            className="absolute w-20 h-20 rounded-full opacity-60 blur-xl mix-blend-screen"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                                scale: [1, 1.5, 1],
                                x: [
                                    Math.cos(angle) * radius,
                                    Math.cos(angle + 0.5) * (radius + 10),
                                    Math.cos(angle) * radius
                                ],
                                y: [
                                    Math.sin(angle) * radius,
                                    Math.sin(angle + 0.5) * (radius + 10),
                                    Math.sin(angle) * radius
                                ],
                                opacity: 0.5
                            }}
                            transition={{
                                duration: 4 + (i * 0.2),
                                repeat: Infinity,
                                ease: "easeInOut",
                                repeatType: "mirror"
                            }}
                            style={{
                                backgroundColor: getActionColor(action.type),
                                zIndex: 20 - i // Newer closer to core visual stack
                            }}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default LivingObject
