import React from 'react'
import { GitHubIcon } from './common/SocialButton';

const LinkIcons = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
);

const ProjectCard = ({ title, desc, tags, gradient, demo, github }) => {
  return (
    <div className='project-card card-bg rounded-2xl overflow-hidden flex flex-col'>
      <div className={`h-1.5 bg-linear-to-r ${gradient}`} />

      <div className='p-6 flex flex-col gap-4 flex-1'>
        <h3 className={`text-blue text-2xl font-bold bg-linear-to-r ${gradient} bg-clip-text`}>
          {title}
        </h3>

        <p className='text-gray-400 text-sm leading-relaxed flex-1'>{desc}</p>

        <div className='flex flex-wrap gap-2'>
          {tags.map((t) => (
            <span key={t} className='tag-chip'>{t}</span>
          ))}
        </div>

        <div className="flex gap-3 pt-1">
          <a href={demo} target="_blank" rel="noreferrer"
            className={`flex-1 bg-linear-to-r ${gradient} text-white text-sm font-semibold py-2.5 rounded-full text-center flex items-center justify-center gap-2 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300 border border-white hover:bg-cyan-400 hover:transition-all hover:duration-300`}>
            <LinkIcons />
            Live Demo
          </a>
          <a href={github} target="_blank" rel="noreferrer"
            className="px-4 card-bg rounded-full text-gray-400 hover:text-white flex items-center justify-center transition-colors hover:border-white/20">
            <GitHubIcon />
          </a>
        </div>

      </div>
    </div>
  )
};

export default ProjectCard;