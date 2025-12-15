import React, { useEffect, useRef } from 'react'
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'
import "../App.css"
import Image from "../assets/retake-hero.webp";

const Banner = () => {

    const mainName = useRef();
    const tagName = useRef();
    const firstTitle = useRef();
    const secondTitle = useRef();
    
  useGSAP(() => {
    const el = mainName.current;

    // Split text and inject spans
    const title = el.innerText.split('');
    el.innerHTML = title.map(letter => {
    return `<span>${letter === ' ' ? '&nbsp;' : letter}</span>`;
    }).join('');

    // Now all spans exist in DOM
    const spans = el.querySelectorAll("span");

    const tl = gsap.timeline();

    tl.from(tagName.current, {
        y: -150,
        opacity: 0,
      duration: 2,
      stagger: 0.09,
      ease: "power2.out"

    })
    // Animate them
    tl.from(spans, {
      y: -500,
      opacity: 0,
      duration: 2,
      stagger: 0.09,
      ease: "power2.out"
    }, "-=1.5");

    tl.from(document.querySelector("img"),{
      scale: 1.15,
      duration: .5,
      ease: "power2.out",
    }, "-=1.2")

  }, []); // Only run on mount

  return (
    <div className='overflow-hidden banner p-[50px] pb-[0] min-h-screen flex flex-col justify-end z-[10]'>
       <img src={Image} alt="banner-image" className='absolute min-h-full z-0 top-0 start-0'/>
        <p className='banner__tag text-white inter overflow-hidden relative z-1'><span ref={tagName} className='inline-block'>💻 - A Frontend <span className='inline-block'>Developer</span></span></p>
        <h1 ref={mainName} className='banner__title space-grotesk text-white relative z-1'>KALPIT RAJPUT</h1>
    </div>
  )
}

export default Banner
