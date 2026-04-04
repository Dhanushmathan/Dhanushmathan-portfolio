/**
 * Smoothly scrolls the page to the element with the given id.
 * @param {string} id - The id of the target section element
 */

export const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
};

/**
 * Returns the currently active section id based on scroll position.
 * @param {string[]} sectionIds - Array of section id strings
 * @param {number} offset - Pixel offset from top (default 120)
 * @returns {string} - Active section id
 */

export const getActiveSection = (sectionIds, offset = 120) => {
    for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && window.scrollY >= el.offsetTop - offset) {
            return sectionIds[i];
        }
    }
    return sectionIds[0];
};