import React from 'react'
import { SocialButton } from './common/SocialButton';
import { SOCIAL_LINKS } from '../helpers/constants';
import { scrollToSection } from '../utils/scrollUtils';

const Footer = () => {
  return (
    <footer className='bg-[#070f1e] py-10 px-4 border-t border-white/5'>
      <div className='max-w-7xl mx-auto flex flex-col items-center gap-5'>
        <span
          className="text-2xl font-display font-bold cursor-pointer"
          onClick={() => scrollToSection("Home")}
        >
          <span className="text-white">Port</span>
          <span className="gradient-text">folio</span>
        </span>

        <div className="flex gap-3">
          {SOCIAL_LINKS.map((s) => (
            <SocialButton key={s.name} name={s.name} href={s.href} />
          ))}
        </div>

        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="gradient-text font-semibold">Dhanush Mathan</span>
          {" "}· Built with React 19 & Tailwind CSS v4
        </p>
      </div>
    </footer>
  )
}

export default Footer;