import { useState } from 'react'
import ThreeScene from './components/ThreeScene'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Header */}
      <header className="glass-effect px-8 py-5 border-b border-white/10">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent animate-gradient">
          Electron + React + Vite + Three.js
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Desktop 3D Application with TailwindCSS
        </p>
      </header>
      
      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 glass-effect border-r border-white/10 p-6 overflow-y-auto custom-scrollbar">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-5">
            Controls
          </h2>
          
          {/* Control Group */}
          <div className="space-y-4 mb-6">
            <button 
              onClick={() => setCount(count + 1)}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-purple-500/50 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Count: {count}
            </button>
            
            <div className="glass-effect p-4 rounded-lg text-sm text-gray-300">
              <p className="font-medium text-gray-200 mb-2">🎮 Controls:</p>
              <ul className="space-y-1 text-xs">
                <li>• <span className="text-cyan-400">Left Click + Drag</span> - Rotate</li>
                <li>• <span className="text-cyan-400">Scroll Wheel</span> - Zoom</li>
                <li>• <span className="text-cyan-400">Right Click + Drag</span> - Pan</li>
              </ul>
            </div>
          </div>
          
          {/* Features List */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold text-pink-400 mb-3">
              Features
            </h3>
            <ul className="space-y-2.5">
              <li className="flex items-center text-sm text-gray-300 pb-2.5 border-b border-white/5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>Electron Desktop App</span>
              </li>
              <li className="flex items-center text-sm text-gray-300 pb-2.5 border-b border-white/5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>React 18</span>
              </li>
              <li className="flex items-center text-sm text-gray-300 pb-2.5 border-b border-white/5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>Vite Fast Build</span>
              </li>
              <li className="flex items-center text-sm text-gray-300 pb-2.5 border-b border-white/5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>Three.js 3D Graphics</span>
              </li>
              <li className="flex items-center text-sm text-gray-300 pb-2.5 border-b border-white/5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>TypeScript Support</span>
              </li>
              <li className="flex items-center text-sm text-gray-300 pb-2.5 border-b border-white/5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>TailwindCSS Styling</span>
              </li>
              <li className="flex items-center text-sm text-gray-300 pb-2.5 hover:text-white transition-colors">
                <span className="mr-2">✅</span>
                <span>Hot Module Replacement</span>
              </li>
            </ul>
          </div>
          
          {/* Stats Card */}
          <div className="mt-6 glass-effect p-4 rounded-lg">
            <h4 className="text-sm font-semibold text-yellow-400 mb-2">
              💡 Quick Stats
            </h4>
            <div className="text-xs text-gray-300 space-y-1">
              <p>Clicks: <span className="text-white font-semibold">{count}</span></p>
              <p>Status: <span className="text-green-400 font-semibold">Active</span></p>
            </div>
          </div>
        </aside>
        
        {/* 3D Scene Container */}
        <main className="flex-1 relative overflow-hidden">
          <ThreeScene />
        </main>
      </div>
    </div>
  )
}

export default App

