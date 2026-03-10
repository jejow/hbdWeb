import { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'motion/react';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters'; // Note: Only 'words' is implemented per request
  direction?: 'top' | 'bottom';
}

export function BlurText({
  text,
  delay = 100,
  className = '',
  // animateBy = 'words', // Kept for interface compliance although implicitly words
  direction = 'bottom',
}: BlurTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const controls = useAnimation();
  const words = text.split(' ');

  // Setup intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) observer.unobserve(containerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      controls.start('visible');
    }
  }, [isVisible, controls]);

  const initialY = direction === 'top' ? -50 : 50;
  
  // Custom transition step equivalent to the requested parameters:
  // `{filter: 'blur(10px)', opacity: 0, y: 50}` through `{filter: 'blur(5px)', opacity: 0.5, y: -5}` to `{filter: 'blur(0px)', opacity: 1, y: 0}`
  
  return (
    <div ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        // We calculate per-word stagger
        const wordDelay = (delay / 1000) * i;

        return (
          <motion.span
            key={i}
            initial={{ filter: 'blur(10px)', opacity: 0, y: initialY }}
            animate={controls}
            variants={{
              visible: {
                filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
                opacity: [0, 0.5, 1],
                y: [initialY, -5, 0],
                transition: {
                  duration: 0.35,
                  delay: wordDelay,
                  ease: 'easeOut',
                  times: [0, 0.5, 1],
                },
              },
            }}
            className="mr-[0.4em] last:mr-0 inline-block"
            // Adding a small padding here avoids clipping the blur effect for characters
            style={{ paddingBottom: '0.1em' }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}
