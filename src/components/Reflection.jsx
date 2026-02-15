import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePulseStore } from '../store/pulseStore'

const REFLECTIONS = [
    "Momentum builds in silence.",
    "Frequency shapes reality.",
    "Balance is an active process.",
    "Small inputs, compound outputs.",
    "The current flows where attention goes.",
    "Stillness reveals direction.",
    "Rhythm over speed.",
]

const Reflection = () => {
    const [text, setText] = useState("")
    const actions = usePulseStore(state => state.actions)
    // Simple heuristic: change reflection based on action count or random daily

    useEffect(() => {
        // Deterministic selection based on date to mimic "Daily" AI
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24)
        const index = dayOfYear % REFLECTIONS.length
        setText(REFLECTIONS[index])
    }, [])

    return (
        <div className="flex justify-center w-full">
            <AnimatePresence mode='wait'>
                <motion.p
                    key={text}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-white/60 text-sm font-light tracking-wide text-center"
                >
                    {text}
                </motion.p>
            </AnimatePresence>
        </div>
    )
}

export default Reflection
