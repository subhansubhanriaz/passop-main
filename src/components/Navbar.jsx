import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-slate-400 text-white'>
    <div className='mycontainer  px-4 py-5 flex justify-between items-center h-14'>
      <div className='logo font-bold text-white'>
        <span className ='text-green-600'>&lt;</span>
        Pass
        <span className='text-green-600'>OP/&gt;</span>
      </div>
      {/* <ul>
        <li className='flex gap-4'>
          <a className='hover:font-bold' href='/'>Home</a>
          <a className='hover:font-bold' href='/'>About</a>
        </li>
      </ul> */}
      <button className='ring-white ring-1 justify-center items-center text-white bg-green-700 my-5 rounded-md flex '>
        <img className='invert p-1 w-10' src ="copilot.png"/>
        <span className='font-bold px-2'>Github</span>
      </button>
    </div>
    </nav>
  )
}

export default Navbar
