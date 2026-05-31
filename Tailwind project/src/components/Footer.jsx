import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 pb-12">
        
        {/* Brand / Logo Column */}
        <div className="col-span-2 md:col-span-1">
          <h1 className="text-2xl font-bold tracking-tight text-white mb-4">
            <span className="text-tomato font-black">B</span>rand
          </h1>
          <p className="text-sm text-slate-500 max-w-xs">
            The best way to review and collaborate on your creative assets seamlessly.
          </p>
        </div>

        {/* Column 1 */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white mb-2 text-sm tracking-wider uppercase">Product</h3>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Features</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Use Cases</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Integrations</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">About Us</a>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white mb-2 text-sm tracking-wider uppercase">Company</h3>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Features</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Use Cases</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Integrations</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">About Us</a>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white mb-2 text-sm tracking-wider uppercase">Resources</h3>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Features</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Use Cases</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Integrations</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">About Us</a>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white mb-2 text-sm tracking-wider uppercase">Legal</h3>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Features</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Use Cases</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">Integrations</a>
          <a href="#" className="hover:text-tomato text-sm transition-colors duration-200">About Us</a>
        </div>
         
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full h-[1px] bg-slate-800"></div>
      </div>

     
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; 2026 Brand. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-400">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer