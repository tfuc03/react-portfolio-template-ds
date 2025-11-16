    import React from 'react'
    import GlareHover from './ui/GlareHover'
    import SpotlightCard from './ui/SpotlightCard'


    function About() {
    return (
        <section>
        <div  id='about_me' className='flex flex-row justify-between place-items-center font-spaceMono m-[100px] h-[100vh]'>
            <div className='flex flex-col gap-7 justify-center'>
                <h1 className='font-bold text-[56px] text-white ' >Let’s get know <br/> about me closer</h1>
                <p className='text-[18px] mb-10 text-white'>Aaronn is a New York-based visual designer focusing on branding <br/> and visual identity. Her portfolio showcases her wide range of <br/> work, spanning books, posters and web design.</p>
                <div style={{   position: 'relative' }}>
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
                            <button className="text-white bg-[#ff9142] pl-7 pr-7 p-3 rounded-xl cursor-pointer">Discover More About Me</button>
                    </GlareHover>
                </div>
            </div> 
                <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(0, 229, 255, 0.2)">
                    <img className='w-[400px] h-[500px]' src="/img/Rectangle_361.jpg" alt="" />
                </SpotlightCard>
        </div>
        </section>
    )
    }

    export default About
