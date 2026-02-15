import { Briefcase, BookOpen, Dumbbell, Zap, Users, Moon, Coffee } from 'lucide-react'

export const ACTIONS = [
    { id: 'work', label: 'Work', icon: Briefcase, color: 'hsl(190, 90%, 50%)', tailwindText: 'text-cyan-400' },     // Cyan
    { id: 'study', label: 'Study', icon: BookOpen, color: 'hsl(45, 90%, 60%)', tailwindText: 'text-yellow-400' },    // Yellow
    { id: 'exercise', label: 'Exercise', icon: Dumbbell, color: 'hsl(140, 80%, 50%)', tailwindText: 'text-green-500' }, // Green
    { id: 'trade', label: 'Trade', icon: Zap, color: 'hsl(270, 80%, 60%)', tailwindText: 'text-purple-400' },       // Purple
    { id: 'connect', label: 'Connect', icon: Users, color: 'hsl(330, 80%, 60%)', tailwindText: 'text-pink-400' },     // Pink
    { id: 'rest', label: 'Rest', icon: Moon, color: 'hsl(220, 60%, 70%)', tailwindText: 'text-indigo-300' },        // Calm Blue
    { id: 'build', label: 'Build', icon: Coffee, color: 'hsl(20, 90%, 60%)', tailwindText: 'text-orange-400' },      // Orange
]

export const getActionColor = (id) => ACTIONS.find(a => a.id === id)?.color || 'hsl(0, 0%, 100%)'
