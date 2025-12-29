import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface KineticTextProps {
    children: string;
    className?: string;
    delay?: number;
    type?: 'words' | 'chars';
}

const KineticText = ({ children, className = "", delay = 0, type = "words" }: KineticTextProps) => {
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!textRef.current) return;
            const elements = textRef.current.children;
            gsap.from(elements, {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.05,
                ease: "power2.out",
                delay: delay
            });
        }, textRef);

        return () => ctx.revert();
    }, [delay]);

    const items = type === 'words' ? children.split(' ') : children.split('');

    return (
        <span ref={textRef} className={`inline-flex flex-wrap ${className}`}>
            {items.map((item, i) => (
                <span key={i} className="inline-block mr-[0.2em]">
                    {item === ' ' ? '\u00A0' : item}
                </span>
            ))}
        </span>
    );
};

export default KineticText;
