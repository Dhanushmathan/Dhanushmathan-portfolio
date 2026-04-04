import React from 'react'

const SectionHeader = ({ eyebrow, title, highlight, center = true }) => (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
        {eyebrow && (
            <p className="text-cyan-400 font-semibold tracking-widest text-sm uppercase mb-3">
                {eyebrow}
            </p>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
            <span className='text-white'>{title}{" "}</span>
            {highlight && <span className="gradient-text">{highlight}</span>}
        </h2>
    </div>
);

export default SectionHeader;