import React from 'react'

function Navbar() {
  return (
    <section className="fixed top-0 left-0 w-full z-50 p-8 pl-20 pr-20 font-spaceMono">       
      <div className='flex flex-row justify-between items-center '>

        <h1 className='text-white font-bold text-3xl cursor-pointer'>AAR<span className='text-[color:var(--color-navButton)]'>O</span>NN</h1>

        <div className='flex flex-row items-center space-x-15 font-medium'>

            <ul className="text-[color:var(--color-navItems)] flex font-bold flex-row space-x-15">
                <li className='p-2 pl-4 pr-4 rounded-3xl hover:bg-[#1A1A1A] hover:text-[#cfd2d9]  hover:border-navItems transition duration-100 ease-in-out cursor-pointer'>HOME</li>
                <li className='p-2 pl-4 pr-4 rounded-3xl hover:bg-[#1A1A1A] hover:text-[#cfd2d9]  hover:border-navItems transition duration-100 ease-in-out cursor-pointer'>ABOUT ME</li>
                <li className='p-2 pl-4 pr-4 rounded-3xl hover:bg-[#1A1A1A] hover:text-[#cfd2d9]  hover:border-navItems transition duration-100 ease-in-out cursor-pointer'>MY WORKS</li>
            </ul>

            <button className="font-bold  text-[#cfd2d9] bg-[#1A1A1A] pl-8 pr-8 pt-2 pb-2 rounded-3xl border-2 border-navItems hover:text-[#464646] hover:bg-[#cfd2d9] cursor-pointer transition duration-100 ease-in-out">CONTACT</button>

        </div>

      </div>
    </section>
  )
}

export default Navbar
