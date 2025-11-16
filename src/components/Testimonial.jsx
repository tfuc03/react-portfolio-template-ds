import React from 'react'
import FuzzyText from './ui/FuzzyText'

function Testimonial() {
  return (
    <section>
        <div className='font-spaceMono flex flex-col justify-center items-center'>
            <FuzzyText 
                baseIntensity={0.2} 
              className='text-white font-bold text-[64px] mb-5'
                >
                Testimonial
            </FuzzyText>                
            <p className='text-[16px] text-center text-white mt-5 mb-5'>“Aaronn was fantastic to work with from start to finish. We were looking for a simple, stand-out logo and <br/> he delivered. I tried designing the logo myself thinking I wouldn’t need to pay the money for a <br/> professional graphic designer but I was very wrong. Working with Aaronn was worth every penny and was <br/> surprisingly affordable! I remember him saying simplicity is key to a successful logo and boy he was right. <br/> I can’t thank Aaronn enough for his effort and professionalism. I would recommend him to anyone looking <br/> for a design!”</p>
            <h3 className='text-[30px] mb-20 text-white'>Martin lee</h3>
        </div>
    </section>
  )
}

export default Testimonial
