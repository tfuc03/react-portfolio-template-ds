import React from 'react'
import GlareHover from './ui/GlareHover'
import FuzzyText from './ui/FuzzyText'


function ProjectHighlight() {

  return (

    <section className='font-spaceMono'>
      <div className='flex flex-col gap-10 items-center  m-20'> 
        <FuzzyText 
                baseIntensity={0.2} 
              className='text-white font-bold text-[64px] mb-5'
                >
                My Projects Highlight
            </FuzzyText>  
   
         <div style={{ position: 'relative' }}>
        <GlareHover
          width="fit-content"
          height="fit-content"
          background="transparent"
          className="rounded-4xl border-none "
          glareColor="#ffffff"
          glareOpacity={0.3}
          glareAngle={-30}
          glareSize={300}
          transitionDuration={800}
          playOnce={false}
        >
        <a href='#about_me'  className="text-white bg-[#262A2C] border-2 border-[#ff9142]  pl-7 pr-7 p-3 rounded-xl cursor-pointer">Explore More →</a>
      </GlareHover>
      </div>
        <div className='grid grid-cols-2 gap-20 justify-between p-10'>

        <div className='flex flex-col gap-5 font-spaceMono'>
            <img className=' w-[560px] h-[620px] h-auto border-none rounded-3xl' src="/img/project_img/pj1.jpg" alt="" />
            <div className='flex flex-col gap-1'>

                    <div className='flex flex-row gap-5 justify-start items-center'>
                        <h1 className='text-[24px] text-white font-bold mb-3'>Brand Journey Improvements</h1>
                        <div>
                            <p className='text-[#FF9142] mb-3'>-----</p>
                        </div>
                        
                    </div>
                    
                   
                   <div className='flex flex-row gap-5 text-[14px] font-spaceMono'>
                    <div className='flex flex-col'>
                        <p className='text-[color:var(--color-navItems)]'>Client:</p>
                        <p className='text-[color:var(--color-navItems)]'>Work:</p>
                    </div>
                    <div className='flex flex-col text-white '>
                        <p>Organic</p>
                        <p><span className='mr-3'>Branding</span> Logo design</p>
                    </div>
                   </div>
                   
                    
            </div>
            
        </div>

        <div className='flex flex-col gap-5 font-spaceMono'>
            <img className=' w-[560px] h-[620px] h-auto border-none rounded-3xl' src="/img/project_img/pj1.jpg" alt="" />
            <div className='flex flex-col gap-1'>

                    <div className='flex flex-row gap-5 justify-start items-center'>
                        <h1 className='text-[24px] text-white font-bold mb-3'>Brand Journey Improvements</h1>
                        <div>
                            <p className='text-[#FF9142] mb-3'>-----</p>
                        </div>
                        
                    </div>
                    
                   
                   <div className='flex flex-row gap-5 text-[14px] font-spaceMono'>
                    <div className='flex flex-col'>
                        <p className='text-[color:var(--color-navItems)]'>Client:</p>
                        <p className='text-[color:var(--color-navItems)]'>Work:</p>
                    </div>
                    <div className='flex flex-col text-white '>
                        <p>Organic</p>
                        <p><span className='mr-3'>Branding</span> Logo design</p>
                    </div>
                   </div>
                   
                    
            </div>
            
        </div>

        <div className='flex flex-col gap-5 font-spaceMono'>
            <img className=' w-[560px] h-[620px] h-auto border-none rounded-3xl' src="/img/project_img/pj1.jpg" alt="" />
            <div className='flex flex-col gap-1'>

                    <div className='flex flex-row gap-5 justify-start items-center'>
                        <h1 className='text-[24px] text-white font-bold mb-3'>Brand Journey Improvements</h1>
                        <div>
                            <p className='text-[#FF9142] mb-3'>-----</p>
                        </div>
                        
                    </div>
                    
                   
                   <div className='flex flex-row gap-5 text-[14px] font-spaceMono'>
                    <div className='flex flex-col'>
                        <p className='text-[color:var(--color-navItems)]'>Client:</p>
                        <p className='text-[color:var(--color-navItems)]'>Work:</p>
                    </div>
                    <div className='flex flex-col text-white '>
                        <p>Organic</p>
                        <p><span className='mr-3'>Branding</span> Logo design</p>
                    </div>
                   </div>
                   
                    
            </div>
            
        </div>

        <div className='flex flex-col gap-5 font-spaceMono'>
            <img className=' w-[560px] h-[620px] h-auto border-none rounded-3xl' src="/img/project_img/pj1.jpg" alt="" />
            <div className='flex flex-col gap-1'>

                    <div className='flex flex-row gap-5 justify-start items-center'>
                        <h1 className='text-[24px] text-white font-bold mb-3'>Brand Journey Improvements</h1>
                        <div>
                            <p className='text-[#FF9142] mb-3'>-----</p>
                        </div>
                        
                    </div>
                    
                   
                   <div className='flex flex-row gap-5 text-[14px] font-spaceMono'>
                    <div className='flex flex-col'>
                        <p className='text-[color:var(--color-navItems)]'>Client:</p>
                        <p className='text-[color:var(--color-navItems)]'>Work:</p>
                    </div>
                    <div className='flex flex-col text-white '>
                        <p>Organic</p>
                        <p><span className='mr-3'>Branding</span> Logo design</p>
                    </div>
                   </div>
                   
                    
            </div>
            
        </div>
        </div> 
      </div>
    </section>
  )
}

export default ProjectHighlight
