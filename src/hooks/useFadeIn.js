import { useState, useRef, useEffect } from 'react';

const useFadeIn = (threshold = 0.1) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold }
        );

        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);

    return { ref, visible };
}

export default useFadeIn;