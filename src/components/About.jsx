import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import image from "../assets/mockofun-curved-text-generator.png";

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  let titleRef = useRef();
  let line = useRef();
  let scrollImg = useRef();

  useGSAP(()=>{

    const text = new SplitType('.about__text', { types: 'words, chars' })

    gsap.fromTo(text.chars, 
    {
      opacity: 0.2,
    },
    {
      opacity: 1,
      duration: 2,
      stagger: .5,
      scrollTrigger:{
        trigger: text.chars,
        start: "top 60%",
        end: "bottom 30%",
        scrub: true,
      }
    })

gsap.fromTo(".about__right", {
  y: 100
}, {
  y: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".about__right",
    start: "top 60%",
    end: "bottom 30%", 
    scrub: true,
  }
});

gsap.fromTo(line.current,{
  width: 0,
},{
  width: "100%",
  duration: 1,
  scrollTrigger: {
  scrub: true,
  trigger: line.current,
  start: "top 60%",
  end: "bottom 30%"
  }
})

gsap.to(scrollImg.current, {
  rotate: 360,
  duration: 10,
  repeat: -1,
  ease: "none",
})


    
  })

  return (
    <div id='about' className="relative z-20 min-h-screen overflow-hidden border-t border-white bg-black p-[50px] flex items-center">
        <div className='flex gap-[200px]'>
        <div className='about__left flex-1 overflow-hidden flex flex-col'>
            <h2 className='text-white space-grotesk about__title max-w-fit' ref={titleRef}>🧑‍💻 - Who I am <span ref={line} className='bottom-line'></span></h2>
            <img ref={scrollImg} src={image} alt='scroll' className='about__scroll-img'/>
        </div>
        <div className='about__right text-white text-3xl flex-1/4 inter'>
            <p className='about__text text-4xl font-light leading-[50px]'>I’m <span className='bg-cyan-400 p-1 font-semibold text-black italic'>Kalpit</span> — a creative Frontend Developer who believes great interfaces are not just coded, they're crafted. With <span className='text-black bg-cyan-400 font-bold p-1'>3.5+</span> years of experience shaping digital experiences, I specialize in turning complex ideas into clean, responsive, and accessible designs using <span className='bg-cyan-400 p-1 font-semibold text-black italic'>HTML, CSS, JavaScript, React, and Sitecore CMS.</span> I blend the precision of a developer with the curiosity of a designer, always aiming to build UI that feels as good as it looks. Whether it’s bringing life to a button or designing fluid interactions, I code with purpose, passion, and a sharp eye for detail.</p>
        </div>
      </div>
    </div>
  )
}

export default About
