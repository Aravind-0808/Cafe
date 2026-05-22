import React, { useState, useEffect, useRef } from 'react';

/**
 * ScrollReveal Component
 * Wraps elements to trigger modern slide/fade animations when scrolled into view.
 */
export default function ScrollReveal({ 
  children, 
  animation = 'fade-up', 
  delay = 0, 
  duration = 800,
  threshold = 0.15,
  once = true
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && domRef.current) {
            observer.unobserve(domRef.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, once]);

  // Map animations to class names
  const getAnimationClass = () => {
    switch (animation) {
      case 'fade-in': return 'rv-fade-in';
      case 'slide-left': return 'rv-slide-left';
      case 'slide-right': return 'rv-slide-right';
      case 'scale-up': return 'rv-scale-up';
      case 'fade-up':
      default:
        return 'rv-fade-up';
    }
  };

  const style = {
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
    willChange: 'transform, opacity'
  };

  return (
    <div
      ref={domRef}
      className={`scroll-reveal-container ${getAnimationClass()} ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      style={style}
    >
      {children}
    </div>
  );
}
