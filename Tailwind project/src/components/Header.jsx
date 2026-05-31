import React, { useState } from 'react'
import Button from './Button'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        
     
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 cursor-pointer">
          <span className="text-tomato font-black">B</span>rand
        </h1>

    
        <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#" className="hover:text-tomato transition-colors duration-200">Features</a>
          <a href="#" className="hover:text-tomato transition-colors duration-200">Use Cases</a>
          <a href="#" className="hover:text-tomato transition-colors duration-200">Integrations</a>
          <a href="#" className="hover:text-tomato transition-colors duration-200">About Us</a>
        </nav>

      
        <div className="hidden md:block">
          <Button title="Join Us" />
        </div>

        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-slate-600 hover:text-slate-900 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-4 space-y-3 shadow-lg absolute w-full left-0">
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-tomato">Features</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-tomato">Use Cases</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-tomato">Integrations</a>
          <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-tomato">About Us</a>
          <div className="pt-2 px-3">
            <Button title="Join Us" className="w-full text-center" />
          </div>
        </div>
      )}
    </div>
  )
}

export default Header