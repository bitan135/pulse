import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { usePulseStore } from '../store/pulseStore'
import { ACTIONS } from '../constants/actions'

const ActionButton = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isHolding, setIsHolding] = useState(false)
    // Get all actions from store to calculate counts
    const actions = usePulseStore(state => state.actions)
    const addAction = usePulseStore(state => state.addAction)
    const clearActions = usePulseStore(state => state.clearActions)

    const handleAction = (type) => {
        addAction(type)
        // Haptic feedback
        if (navigator.vibrate) navigator.vibrate(10)
        setIsOpen(false)
    }

    // Helper to get count for today
    const getTodayCount = (type) => {
        const now = new Date()
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
        return actions.filter(a => a.type === type && a.timestamp >= startOfDay).length
    }

    return (
        <div className="relative flex flex-col items-center">
            {/* Action Grid */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20, x: "-50%" }}
                        animate={{ opacity: 1, scale: 1, y: 0, x: "-50%" }}
                        exit={{ opacity: 0, scale: 0.8, y: 20, x: "-50%" }}
                        className="absolute bottom-24 left-1/2 flex flex-wrap justify-center w-48 gap-4 bg-black/40 backdrop-blur-xl p-4 rounded-3xl border border-white/10"
                    >
                        {ACTIONS.map((action, index) => {
                            const count = getTodayCount(action.id)
                            return (
                                <motion.button
                                    key={action.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0, transition: { delay: index * 0.05 } }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleAction(action.id)}
                                    className={`relative p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors ${action.tailwindText}`}
                                    style={{ boxShadow: `0 0 15px -5px ${action.color}` }}
                                >
                                    <action.icon size={24} strokeWidth={1.5} color={action.color} />

                                    {/* Intuitive Count Indicator */}
                                    {count > 0 && (
                                        <div className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-black/50 border border-white/10">
                                            <span className="text-[10px] font-medium text-white/80">{count}</span>
                                        </div>
                                    )}
                                </motion.button>
                            )
                        })}

                        {/* Hold to Clear Button */}
                        <div className="w-full flex justify-center mt-2 border-t border-white/10 pt-2">
                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1, transition: { delay: 0.3 } }}
                                onPointerDown={() => setIsHolding(true)}
                                onPointerUp={() => setIsHolding(false)}
                                onPointerLeave={() => setIsHolding(false)}
                                className="relative p-2 rounded-full text-white/40 hover:text-white/80 hover:bg-white/5 transition-colors"
                            >
                                <Trash2 size={16} />

                                {/* Progress Ring */}
                                {isHolding && (
                                    <svg className="absolute inset-0 -rotate-90 pointer-events-none" width="100%" height="100%" viewBox="0 0 32 32">
                                        <circle
                                            cx="16" cy="16" r="14"
                                            fill="none"
                                            stroke="rgba(255,50,50,0.5)"
                                            strokeWidth="2"
                                            strokeDasharray="100"
                                            pathLength="1"
                                        />
                                        <motion.circle
                                            cx="16" cy="16" r="14"
                                            fill="none"
                                            stroke="red"
                                            strokeWidth="2"
                                            strokeDasharray="100" // pathLength
                                            pathLength="1"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1.5, ease: "linear" }}
                                            onAnimationComplete={() => {
                                                clearActions()
                                                if (navigator.vibrate) navigator.vibrate([50, 50, 50])
                                                setIsOpen(false)
                                                setIsHolding(false)
                                            }}
                                        />
                                    </svg>
                                )}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.9 }}
                animate={{ rotate: isOpen ? 45 : 0 }}
                className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center text-white shadow-lg hover:bg-white/20 transition-all"
            >
                <Plus size={32} strokeWidth={1} />
            </motion.button>
        </div>
    )
}

export default ActionButton
