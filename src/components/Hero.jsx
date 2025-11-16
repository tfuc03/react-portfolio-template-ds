import React from 'react'
import GlareHover from './ui/GlareHover'

function Hero() {
  return (
    <section className='pt-70 pb-[-30] h-[100vh] font-spaceMono'>
      <div className='p-1 flex flex-col justify-center items-center'>
        <h1 className='text-[82px] font-bold flex text-center mb-20 text-white'>Adaptive Logo Design <br/>for Your Brand</h1>
        
        <div style={{ height: '200px', position: 'relative' }}>
        <GlareHover
          width="fit-content"
          height="fit-content"
          background="transparent"
          className="rounded-4xl border-none"
          glareColor="#ffffff"
          glareOpacity={0.3}
          glareAngle={-30}
          glareSize={300}
          transitionDuration={800}
          playOnce={false}
        >
        <a href='#about_me'  className="text-white bg-[#ff9142] pl-7 pr-7 p-3 rounded-1xl cursor-pointer">Explore Works →</a>
      </GlareHover>
      </div>
        
      </div>
    </section>
  )
}

export default Hero
