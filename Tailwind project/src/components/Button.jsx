import React from 'react'

const Button = ({ title, className = "", ...props }) => {
  return (
    <button 
      className={`bg-[tomato] text-white font-medium rounded-xl py-3 px-6 
      hover:bg-[#e65c40] active:scale-95 transition-all duration-200 
      shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[tomato]/50 ${className}`}
      {...props}
    >
      {title}
    </button>
  )
}

export default Button