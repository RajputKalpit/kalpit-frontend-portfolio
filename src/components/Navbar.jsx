import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react';
import gsap from 'gsap';

const menuItems = ['Home', 'About', 'Projects', 'Experience', 'Contact'];

const Navbar = () => {
  const navbar = useRef();

  // Initial stagger animation
  useGSAP(() => {
    const navItems = navbar.current.querySelectorAll('.navbar__item span:first-child');
    gsap.from(navItems, {
      y: -100,
      duration: 1,
      stagger: 0.07,
      ease: 'power2.out'
    });
  }, []);

  // Mouse enter animation
  const handleMouseEnter = (e) => {
    const spans = e.currentTarget.querySelectorAll('span');
    gsap.to(spans, {
      y: -32,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  // Mouse leave to reset
  const handleMouseLeave = (e) => {
    const spans = e.currentTarget.querySelectorAll('span');
    gsap.to(spans, {
      y: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  return (
    <div
      ref={navbar}
      className="text-white text-2xl absolute top-[30px] right-[50px] h-[32px] flex items-start gap-5 navbar overflow-hidden"
    >
      {menuItems.map((item) => (
        <div
          key={item}
          className="flex flex-col navbar__item cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <span>{item}</span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
};

export default Navbar;
