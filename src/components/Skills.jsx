import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react'
import SplitType from 'split-type';
import gsap from 'gsap';

const Skills = () => {

  let cards = useRef();

useGSAP(()=>{
    let text = new SplitType(".skills__title", { types: 'lines,words' });
  gsap.fromTo(text.words, {
    y: "100%",
    opacity: 0,
    duration: 1,
  },{
    y: 0,
    opacity: 1,
    duration: 1.2,
    scrollTrigger:{
      trigger: text.words,
      ease: "power3.out",
      start: "top 85%",
      end: "top 85%",
      toggleActions: "play none reverse none",
    }
  })

  let targetCards = cards.current.querySelectorAll(".skills__card");
    gsap.to(targetCards,{
    transform: "none",
    left: "0",
    top: "0",
    duration: .7,
    scrollTrigger:{
      trigger: targetCards,
      start: "top 70%",
      end: "top 70%",
      toggleActions: "play none reverse none",
    }
  })
  

}, [])

return (
  <div id="skills" className='skills min-h-screen bg-black p-[50px] pt-[50px]'>
    <h2 className='skills__title text-white font-light space-grotesk'>I build with soul and strategy.</h2>

<div ref={cards} className='skills__cards'>

  <div className='skills__card skills__card-01'>
    <h3 className='space-grotesk'>Core Frontend Technologies</h3>
    <ul>
      <li>HTML5</li>
      <li>CSS3</li>
      <li>Javascript</li>
      <li>Bootstrap</li>
      <li>SCSS</li>
    </ul>

  </div>
  <div className='skills__card skills__card-02'>
    <h3 className='space-grotesk'>Frameworks & Libraries</h3>
    <ul>
      <li>React.js</li>
      <li>jQuery</li>
      <li>GSAP</li>
      <li>Tailwind CSS</li>
    </ul>
  </div>
  <div className='skills__card skills__card-03'>
    <h3 className='space-grotesk'>Tools & Workflow</h3>
    <ul>
      <li>Git</li>
      <li>Figma</li>
      <li>Storybook</li>
    </ul>
  </div>

</div>

  </div>
)
}

export default Skills
