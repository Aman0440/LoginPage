import React from 'react'
import Navbar from './Navbar'
import Loginsec from './loginsec'

const Section1 = () => {
  return (
    <div className="relative h-screen w-full bg-black overflow-hidden">

      {/* 🔥 Yellow Glow */}
      <div className="absolute top-0 left-0 w-[650px] h-[650px] bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.7),transparent_52%)] blur-4xl"></div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Loginsec />
      </div>

    </div>
  )
}

export default Section1