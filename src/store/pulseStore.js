import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const ACTION_TYPES = ['work', 'study', 'exercise', 'trade', 'build', 'connect', 'rest']

export const usePulseStore = create(
    persist(
        (set, get) => ({
            actions: [],
            lastReflection: null,

            addAction: (type) => set((state) => ({
                actions: [...state.actions, { id: Date.now(), type, timestamp: Date.now() }]
            })),

            clearActions: () => set({ actions: [] }),

            // Computed properties for visual state
            getVisualState: () => {
                const { actions } = get()
                const now = Date.now()
                const oneDay = 24 * 60 * 60 * 1000

                // Filter recent actions (last 24h for immediate energy)
                const recentActions = actions.filter(a => now - a.timestamp < oneDay)
                const energy = Math.min(recentActions.length / 5, 1) // Cap at 5 actions for max energy

                // Consistency (simple check of activity over last 3 days)
                // This is a simplified logic for MVP
                const consistency = Math.min(actions.length / 20, 1)

                // Variety (how many unique types in recent history)
                const uniqueTypes = new Set(recentActions.map(a => a.type)).size
                const balance = Math.min(uniqueTypes / 3, 1)

                return { energy, consistency, balance }
            },

            setReflection: (text) => set({ lastReflection: { text, date: new Date().toDateString() } })
        }),
        {
            name: 'pulse-storage',
        }
    )
)
