import React from 'react'

const Navbar = () => {
  return (
    <div className='h-[10vh] w-full flex items-center justify-between px-10 py-10'>
      <h1 className='text-white text-3xl ml-10'>Panda.</h1>
      <nav className='mr-25'>
        <ul className='text-yellow-100 flex  items-center justify-between gap-18'>
          <li>Home</li>
          <li>Gallery</li>
          <li>Blog</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
