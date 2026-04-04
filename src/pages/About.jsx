import React from 'react'
import SectionWrapper from '../components/common/SectionWrapper';
import SectionHeader from '../components/common/SectionHeader';
import { SOCIAL_LINKS, STATS } from '../helpers/constants';
import { SocialButton } from '../components/common/SocialButton';
import { downloadResume } from '../utils/downloadUtils';

const DownloadIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const About = () => {
  return (
    <SectionWrapper id='About' className='py-24 px-4 mesh-bg border-t border-t-cyan-500'>
      <div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center'>

        <div className='flex flex-col gap-6'>
          <SectionHeader eyebrow='About Me' title="Software" highlight="Developer" center={false} />

          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            My journey into{" "}
            <span className="text-cyan-400">Software Development</span> started with curiosity about
            how websites and applications work behind the scenes. Over time, I developed a strong
            interest in <span className="text-blue-400">Full Stack Development</span>, working with
            both frontend and backend technologies.
          </p>
          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            Today, I build end-to-end web applications using{" "}
            <span className="text-cyan-400">Java, Spring Boot, React.js, and databases like MySQL</span>.
            I love solving real-world problems, improving system performance, and turning ideas into
            functional products.
          </p>
          <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
            I believe in clean architecture, continuous learning, and building software that creates
            real impact.
          </p>

          <div className="flex gap-3 flex-wrap">
            {SOCIAL_LINKS.map((s) => (
              <SocialButton key={s.name} name={s.name} href={s.href} />
            ))}
          </div>

          <div>
            <button onClick={downloadResume} className="bg-linear-to-r from-cyan-500 to-blue-600 text-white font-semibold px-8 py-3 rounded-full glow-btn cursor-pointer flex items-center gap-2 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300">
              <DownloadIcon />
              <span>Resume</span>
            </button>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-4'>
          {STATS.map(({ num, label }) => (
            <div key={label}
              className="card-bg rounded-2xl p-6 flex flex-col items-center text-center hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1">
              <span className="text-4xl font-display font-bold gradient-text">{num}</span>
              <span className="text-gray-400 text-sm mt-1">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default About;