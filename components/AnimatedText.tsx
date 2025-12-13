import React from 'react';

interface AnimatedTextProps {
  text: string;
  stagger?: number;
  delay?: number;
  className?: string;
  as?: React.ElementType;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ text, stagger = 15, delay = 0, className, as: Component = 'p' }) => {
  // Split by markdown for bold, but also handle newlines
  const parts = text.split(/(\*\*.*?\*\*|\n)/g).filter(part => part);

  let charIndex = 0;

  return (
    <Component className={className}>
      {parts.map((part, i) => {
        if (part === '\n') {
          return <br key={`br-${i}`} />;
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          const content = part.slice(2, -2);
          return (
            <strong key={`strong-${i}`}>
              {content.split('').map((char, j) => {
                const animationDelay = `${delay + (charIndex++) * stagger}ms`;
                return (
                  <span
                    key={`${char}-${j}`}
                    className="animate-reveal-char"
                    style={{ animationDelay }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                );
              })}
            </strong>
          );
        } else {
          return part.split('').map((char, j) => {
            const animationDelay = `${delay + (charIndex++) * stagger}ms`;
            return (
              <span
                key={`${char}-${j}`}
                className="animate-reveal-char"
                style={{ animationDelay }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            );
          });
        }
      })}
    </Component>
  );
};

export default AnimatedText;
