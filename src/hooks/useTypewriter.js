import { useEffect, useState } from "react";

export const useTypewriter = (words, speed = 100, pause = 1500) => {
    const [display, setDisplay] = useState("");
    const [wordIdx, setWordIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = words[wordIdx];

        const timeout = setTimeout(() => {
            if (!deleting) {
                setDisplay(current.slice(0, charIdx + 1));
                if (charIdx + 1 === current.length) {
                    setTimeout(() => setDeleting(true), pause);
                } else {
                    setCharIdx((c) => c + 1);
                }
            } else {
                setDisplay(current.slice(0, charIdx - 1));
                if (charIdx - 1 === 0) {
                    setDeleting(false);
                    setWordIdx((w) => (w + 1) % words.length);
                } else {
                    setCharIdx((c) => c - 1);
                }
            }
        }, deleting ? speed / 2 : speed);

    }, [charIdx, deleting, wordIdx, words, speed, pause]);

    return display;
}