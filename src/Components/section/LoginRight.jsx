import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Logsec2 = () => {
  return (
    <div className='w-1/2 h-full flex items-center justify-center'>
      <div className=' ml-40 h-[60vh] w-[60vh] bg-black rounded-full overflow-hidden'>
        <img className="w-full h-full object-cover" src="https://i.pinimg.com/originals/3c/ec/6e/3cec6e114707f709f8175ebf6b0ad23d.png" alt="" />
      </div>
      <div className='h-[60vh] w-[10vh] ml-10 '>
        <div className='flex flex-col gap-8 mt-6 ml-3'> 
        <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
          <i className="ri-linkedin-box-fill text-3xl"></i>
        </div>
        <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
          <i className="ri-twitter-fill text-3xl "></i>
        </div>
        <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
          <i className="ri-github-fill text-3xl"></i>
        </div>
        <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
          <i className="ri-instagram-fill text-3xl"></i>
        </div>
        <div className="bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center">
          <i className="ri-facebook-box-fill text-3xl "></i>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Logsec2
