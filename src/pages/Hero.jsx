import React from 'react'
import { useTypewriter } from '../hooks/useTypewriter';
import { SOCIAL_LINKS, TYPEWRITER_WORDS } from '../helpers/constants';
import { SocialButton } from '../components/common/SocialButton';
import { scrollToSection } from '../utils/scrollUtils';

const Hero = () => {

  const typed = useTypewriter(TYPEWRITER_WORDS);

  return (
    <section id='Home' className='mesh-bg min-h-screen flex items-center relative overflow-hidden px-4'>
      <div className='blob w-96 h-96 bg-cyan-400 top-10 left-10' />
      <div className="blob w-80 h-80 bg-blue-600 bottom-20 right-20" style={{ animationDelay: "3s" }} />

      <div className='max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center py-28'>

        <div className='flex justify-center order-first md:order-0'>
          <div className='relative'>
            <div className='photo-ring w-60 h-60 sm:w-76 sm:h-76 md:w-88 md:h-88 flex items-center justify-center' style={{ width: "clamp(220px,30vw,340px)", height: "clamp(220px,30vw,340px)", boxShadow: "0 0 50px rgba(34,211,238,0.25)" }}>
              <div className='photo-inner flex items-center justify-center' style={{ width: "calc(100% - 6px)", height: "calc(100% - 6px)" }}>
                <div className="w-full h-full bg-linear-to-br from-[#1a3a6e] to-[#0d2444] flex items-center justify-center">
                  {/* Replace this div with your <img> tag */}
                  <span className="font-display font-bold gradient-text select-none"
                    style={{ fontSize: "clamp(3rem,8vw,5rem)" }}>DM</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-4 card-bg rounded-2xl px-4 py-2 text-sm font-semibold text-cyan-300 whitespace-nowrap">
              ⚡ Open to Work
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-5 text-center md:text-left'>
          <p className='text-cyan-400 font-medium tracking-widest text-sm uppercase'>Hello I'm</p>

          <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white'>Dhanush Mathan</h1>

          <h2 className='text-xl sm:text-2xl font-semibold text-gray-200 min-h-8'>And I'm a{" "}
            <span className='gradient-text'>
              {typed} <span className='cursor-blink'>|</span>
            </span>
          </h2>

          <p className="text-gray-400 leading-relaxed max-w-lg mx-auto md:mx-0 text-sm sm:text-base">
            A passionate{" "}
            <span className="text-cyan-400">Software Developer</span> specializing in Java Full Stack Development.
            I build robust backend systems with Spring Boot, design responsive frontends with React.js,
            and integrate secure REST APIs with optimized databases.
          </p>

          <div className='flex items-center justify-center gap-3 md:justify-start'>
            {SOCIAL_LINKS.map((s) => (
              <SocialButton key={s.name} name={s.name} href={s.href} />
            ))}
          </div>

          <div className='flex gap-4 flex-wrap justify-center md:justify-start'>
            <button onClick={() => scrollToSection("Contact")} className='bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold px-8 py-3 rounded-full glow-btn cursor-pointer'>Hire Me</button>
            <button onClick={() => scrollToSection("Contact")} className='border border-cyan-500/50 text-cyan-400 font-semibold px-8 py-3 rounded-full hover:bg-cyan-500/10 transition-all duration-300 cursor-pointer'>Contact Me</button>
          </div>
        </div>
      </div>

      <div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce opacity-40'>
        <span className='text-xs text-gray-500'>Scroll</span>
        <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}

export default Hero;