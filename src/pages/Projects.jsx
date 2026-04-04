import React from 'react'
import SectionWrapper from '../components/common/SectionWrapper';
import SectionHeader from '../components/common/SectionHeader';
import { PROJECTS } from '../helpers/constants';
import { GitHubIcon } from '../components/common/SocialButton';
import ProjectCard from '../components/ProjectCard';



// const ProjectCard = ({ title, desc, tags, gradient, demo, github }) => (
//   <div className='project-card card-bg rounded-2xl overflow-hidden flex flex-col'>
//     <div className={`h-1.5 bg-linear-to-r ${gradient}`} />

//     <div className='p-6 flex flex-col gap-4 flex-1'>
//       <h3 className={`text-blue text-2xl font-bold bg-linear-to-r ${gradient} bg-clip-text`}>
//         {title}
//       </h3>

//       <p className='text-gray-400 text-sm leading-relaxed flex-1'>{desc}</p>

//       <div className='flex flex-wrap gap-2'>
//         {tags.map((t) => (
//           <span key={t} className='tag-chip'>{t}</span>
//         ))}
//       </div>

//       <div className="flex gap-3 pt-1">
//         <a href={demo} target="_blank" rel="noreferrer"
//           className={`flex-1 bg-linear-to-r ${gradient} text-white text-sm font-semibold py-2.5 rounded-full text-center flex items-center justify-center gap-2 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-300 border border-white hover:bg-cyan-400 hover:transition-all hover:duration-300`}>
//           <LinkIcons />
//           Live Demo
//         </a>
//         <a href={github} target="_blank" rel="noreferrer"
//           className="px-4 card-bg rounded-full text-gray-400 hover:text-white flex items-center justify-center transition-colors hover:border-white/20">
//           <GitHubIcon />
//         </a>
//       </div>

//     </div>
//   </div>
// );

const Projects = () => {
  return (
    <SectionWrapper id='Projects' className='py-24 px-4 mesh-bg border-t border-t-cyan-500' >
      <div className='max-w-7xl mx-auto'>
        <SectionHeader eyebrow="What I've Built" title="My" highlight="Projects" />
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {PROJECTS.map((p) => {
            return <ProjectCard key={p.title} {...p} />;
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Projects;