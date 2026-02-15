import { useState } from 'react'
import LivingObject from './components/LivingObject'
import ActionButton from './components/ActionButton'
import Reflection from './components/Reflection'

function App() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(50,50,80,0.4),transparent_70%)]" />

      {/* Main Content */}
      <LivingObject />

      <div className="absolute bottom-10 z-10">
        <ActionButton />
      </div>

      <div className="absolute top-10 w-full px-6 pointer-events-none">
        <Reflection />
      </div>
    </div>
  )
}

export default App
