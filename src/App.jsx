import { useCallback, useState, useEffect, useRef } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(5);
  const [incNum, setIncNum] = useState(false);
  const [incChar, setIncChar] = useState(false);
  const [password, setPassword] = useState("");

  const passRef = useRef(null);

  const generatePassword = useCallback(() => {
    let pass = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM"
    const num = "1234567890"
    const char = "!@#$%^&*()"

    if (incChar) pass += char;
    if (incNum) pass += num;
    let str = "";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random()* pass.length)
      str += pass.charAt(index);

    }

    setPassword(str)
  }, [length, incChar, incNum, setPassword])


  useEffect(() => {
    generatePassword()
  }, [length, incChar, incNum]);


  function copyToClip() {
    passRef.current?.select()
    navigator.clipboard.writeText(password)
  }
  return (
    <div class="flex items-center justify-center min-h-screen bg-black p-4">
  
  <div class="w-full max-w-2xl bg-[#1e2533] rounded-2xl p-8 shadow-xl font-sans">
    
    <h2 class="text-white text-3xl font-medium text-center mb-8">
      Password generator
    </h2>

    <div class="flex items-center bg-white rounded-xl overflow-hidden mb-8 h-16">
      <input 
        type="text" 
        className="flex-1 px-4 text-2xl tracking-wide font-normal bg-transparent text-[#e07a38] focus:outline-none selection:bg-[#b4d5fe] selection:text-[#e07a38]"
        value={password}
        ref={passRef}
      />
      <button 
        type="button" 
        onClick={copyToClip}
        className="bg-[#2557d6] text-white text-2xl font-normal px-8 h-full flex items-center justify-center transition-colors hover:bg-[#1d46b3] active:bg-[#15348a]"
      >
        copy
      </button>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-6 text-[#e07a38] text-2xl font-medium">
      
      <div class="flex items-center gap-4 flex-1 min-w-62.5">
        <input 
          type="range" 
          min="1" 
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="w-44 h-3 bg-white rounded-full appearance-none cursor-pointer accent-[#2557d6]"
        />
        <span class="w-32 whitespace-nowrap">Length: {length} </span>
      </div>

      <label class="flex items-center gap-3 cursor-pointer select-none relative">
        <input 
          type="checkbox" 
          checked={incNum}
          onChange={() => setIncNum(prev => !prev)}
          className="w-6 h-6 rounded border-2 border-[#e07a38] bg-transparent appearance-none checked:bg-[#2557d6] checked:border-[#2557d6] focus:outline-none cursor-pointer peer"
        />
        <svg 
          class="absolute left-1 top-1 w-4 h-4 text-white pointer-events-none hidden peer-checked:block" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
        </svg>
        <span>Numbers</span>
      </label>

      <label class="flex items-center gap-3 cursor-pointer select-none relative">
        <input 
          type="checkbox"
          checked={incChar}
          onChange={() => setIncChar(prev => !prev)}
          className="w-6 h-6 rounded border-2 border-[#e07a38] bg-transparent appearance-none checked:bg-[#2557d6] checked:border-[#2557d6] focus:outline-none cursor-pointer peer"
        />
        <svg 
          class="absolute left-1 top-1 w-4 h-4 text-white pointer-events-none hidden peer-checked:block" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
        </svg>
        <span>Characters</span>
      </label>

    </div>
  </div>
</div>
  )
}

export default App
