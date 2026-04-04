import { useEffect, useState } from "react";
import { getActiveSection } from "../utils/scrollUtils";

/**
 * Tracks which section is currently in view and whether the page
 * has been scrolled past a threshold.
 * @param {string[]} sectionIds
 * @param {number}   scrollThreshold - px before navbar styling kicks in
 * @returns {{ activeSection: string, scrolled: boolean }}
 */

export const useScrollSpy = (sectionIds, scrollThreshold = 20) => {
    const [activeSection, setActiveSection] = useState(sectionIds[0] || "");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > scrollThreshold);
            setActiveSection(getActiveSection(sectionIds));
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [sectionIds, scrollThreshold]);

    return { activeSection, scrolled };
};