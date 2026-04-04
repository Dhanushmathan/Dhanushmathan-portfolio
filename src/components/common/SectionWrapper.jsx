import React from 'react'
import { useFadeInUp } from '../../hooks/useFadeInUp';

const SectionWrapper = ({ id, className = "", children }) => {
    const { ref, visible } = useFadeInUp();
    return (
        <section id={id} ref={ref} className={`fade-in-up ${visible ? "visible" : ""} ${className}`}>
            {children}
        </section>
    )
}

export default SectionWrapper;