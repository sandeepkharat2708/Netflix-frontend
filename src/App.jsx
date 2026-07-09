// ===========================
// App.jsx — Root Component
// ===========================
//
// WHY THIS FILE EXISTS:
// App.jsx is the ROOT component — the top of our component tree.
// Every other component in our app is a child of this one.
//
// WHAT IT WILL DO (eventually):
// - Set up React Router (page navigation)
// - Wrap the app in AuthContext (authentication state)
// - Define all routes (/, /login, /signup, /movie/:id, etc.)
//
// RIGHT NOW:
// We're starting with a simple landing page to verify
// that React + Vite + Tailwind are all working correctly.

import { useState } from 'react'

function App() {
  // useState hook: creates a piece of state called 'count'
  // count = current value (starts at 0)
  // setCount = function to update the value
  const [count, setCount] = useState(0)

  return (
    // min-h-screen = minimum height of 100vh (full viewport)
    // flex flex-col = flexbox layout, stack children vertically
    // items-center justify-center = center content both ways
    // bg-netflix-black = our custom Netflix background color
    <div className="min-h-screen flex flex-col items-center justify-center bg-netflix-black">

      {/* Netflix Logo / Title */}
      {/* text-5xl = large text, font-bold = bold weight */}
      {/* text-netflix-red = our custom Netflix red color */}
      {/* tracking-wider = increased letter spacing for impact */}
      <h1 className="text-5xl md:text-7xl font-extrabold text-netflix-red tracking-wider mb-4">
        NETFLIX
      </h1>

      {/* Subtitle */}
      {/* text-netflix-text = our light gray text color */}
      {/* text-lg = larger text, mt-2 = margin-top */}
      <p className="text-netflix-text text-lg md:text-xl mt-2 text-center px-4">
        Your Netflix Clone is ready to build 🎬
      </p>

      {/* Status indicator showing the tech stack works */}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {/* Each badge shows a working technology */}
        {['React', 'Vite', 'Tailwind CSS v4', 'Framer Motion'].map((tech) => (
          <span
            key={tech}
            className="px-4 py-2 rounded-full bg-netflix-gray text-netflix-text text-sm font-medium
                       hover:bg-netflix-red hover:text-white transition-all duration-300 cursor-default"
          >
            ✅ {tech}
          </span>
        ))}
      </div>

      {/* Interactive counter to prove React state is working */}
      <button
        onClick={() => setCount((prev) => prev + 1)}
        className="mt-10 px-8 py-3 bg-netflix-red text-white font-semibold text-lg rounded
                   hover:bg-netflix-red-hover active:scale-95 transition-all duration-200
                   shadow-lg shadow-netflix-red/30"
      >
        Clicked {count} times
      </button>

      {/* Footer message */}
      <p className="mt-12 text-netflix-light-gray text-sm">
        Phase 4 — Frontend setup complete. Ready for components.
      </p>
    </div>
  )
}

// Export so main.jsx can import and render it
export default App
