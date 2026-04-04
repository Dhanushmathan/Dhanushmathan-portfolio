import React from 'react'
import SectionWrapper from '../components/common/SectionWrapper';
import SectionHeader from '../components/common/SectionHeader';
import { SKILLS } from '../helpers/constants';

const SkillCard = ({ name, icon }) => (
  <div className="skill-card card-bg rounded-2xl p-5 flex flex-col items-center gap-3 cursor-default">
    {typeof icon === "string" ? (
      <img
        src={icon}
        alt={name}
        className="w-12 h-12 object-contain"
        onError={(e) => { e.target.style.display = "none"; }}
      />
    ) : (
      <div className="w-12 h-12">
        {icon}
      </div>
    )}
    <span className="text-sm font-medium text-gray-300">{name}</span>
  </div>
);

const Skills = () => {
  return (
    <SectionWrapper id="Skills" className='py-24 px-4 mesh-bg border-t border-t-cyan-500'>
      <div className='max-w-7xl mx-auto'>
        <SectionHeader eyebrow="What I Know" title="My" highlight="Skills" />
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
          {
            SKILLS.map((skill) => (
              <SkillCard key={skill.name} {...skill} />
            ))
          }
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Skills;