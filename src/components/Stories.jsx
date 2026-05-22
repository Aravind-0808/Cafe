import React, { useState, useEffect, useRef } from 'react';
import { Award } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Sub-component: Viewport-triggered animated metric counter
function StatCounter({ target, suffix = '', duration = 1800 }) {
  const [count, setCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          let start = 0;
          const end = parseInt(target, 10);
          if (start === end) return;

          const totalMilliseconds = duration;
          // Step calculations
          const stepSize = Math.max(Math.ceil(end / 40), 1);
          const incrementTime = Math.max(Math.floor(totalMilliseconds / (end / stepSize)), 20);

          const timer = setInterval(() => {
            start += stepSize;
            if (start >= end) {
              clearInterval(timer);
              setCount(end);
            } else {
              setCount(start);
            }
          }, incrementTime);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.15 }
    );

    const currentRef = elementRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [target, duration, hasTriggered]);

  const formatCount = (num) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}k`;
    }
    return num;
  };

  return (
    <span ref={elementRef} className="stat-num">
      {formatCount(count)}{suffix}
    </span>
  );
}

export default function Stories() {
  return (
    <section id="story" className="stories-section">
      <div className="container">
        <div className="section-header">
          <ScrollReveal animation="fade-up">
            <span className="section-subtitle">Our Heritage</span>
            <h2 className="section-title">The Roast & The Craft</h2>
          </ScrollReveal>
        </div>

        <div className="grid-2">
          {/* Left Side: Copy & Info Reveal */}
          <ScrollReveal animation="slide-right">
            <div className="story-content">
              <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>
                Roasting with Passion, <br />
                Sipping with Purpose.
              </h3>
              <p className="story-accent">
                "We believe coffee is more than just a morning routine. It is a sensory ritual that connects people across borders."
              </p>
              <p>
                Founded by a collective of passionate baristas and roasting artisans in 2026, Aroma & Co. was born from a simple mission: to source the finest single-origin coffee beans ethically and roast them to unleash their peak flavor profile.
              </p>
              <p>
                We collaborate directly with local farmers in Ethiopia, Colombia, and Sumatra, ensuring fair trade practices that elevate farming communities while securing top-tier specialty lots for our guests.
              </p>

              {/* Performance/Pride stats */}
              <div className="stories-stats">
                <div className="stat-item">
                  <StatCounter target="100" suffix="%" />
                  <span className="stat-label">Organic & Direct</span>
                </div>
                <div className="stat-item">
                  <StatCounter target="18" suffix="+" />
                  <span className="stat-label">Single Origins</span>
                </div>
                <div className="stat-item">
                  <StatCounter target="12000" suffix="+" />
                  <span className="stat-label">Happy Guests</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Side: Graphic Representation Reveal */}
          <ScrollReveal animation="slide-left" delay={200}>
            <div>
              <div className="story-graphics">
                <img 
                  src="/assets/cafe_interior.png" 
                  alt="Aroma & Co. Premium Cafe Interior" 
                  className="story-main-img" 
                />
                
                {/* Overlaid Badge */}
                <div className="story-badge">
                  <div className="story-badge-icon">
                    <Award size={28} />
                  </div>
                  <div className="story-badge-text">
                    <h4>Roastery Certified</h4>
                    <p>SCAA Grade 92+ Specialty</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
