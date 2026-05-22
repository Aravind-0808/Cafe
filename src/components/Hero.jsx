import React, { useState } from 'react';
import { ArrowRight, Coffee, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Hero() {
  const [clickCount, setClickCount] = useState(0);
  const [isPouring, setIsPouring] = useState(false);

  const handleCupClick = () => {
    setClickCount(prev => prev + 1);
    setIsPouring(true);
    setTimeout(() => setIsPouring(false), 800);
  };

  const handleScrollTo = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Decorative Vector Coffee Beans */}
      <svg className="floating-bean bean-1" viewBox="0 0 100 100" fill="currentColor" style={{ color: 'var(--accent)' }}>
        <path d="M50,15 C25,15 15,35 15,50 C15,68 30,85 50,85 C75,85 85,65 85,50 C85,32 70,15 50,15 Z M48,80 C32,78 22,65 22,50 C22,41 27,29 35,23 C31,29 28,38 29,48 C30,58 37,68 47,73 C49,75 51,76 53,77 C51,78 50,79 48,80 Z M65,77 C69,71 72,62 71,52 C70,42 63,32 53,27 C51,25 49,24 47,23 C49,22 50,21 52,20 C68,22 78,35 78,50 C78,59 73,71 65,77 Z" />
      </svg>
      <svg className="floating-bean bean-2" viewBox="0 0 100 100" fill="currentColor" style={{ color: 'rgba(var(--accent-rgb), 0.5)' }}>
        <path d="M50,15 C25,15 15,35 15,50 C15,68 30,85 50,85 C75,85 85,65 85,50 C85,32 70,15 50,15 Z M48,80 C32,78 22,65 22,50 C22,41 27,29 35,23 C31,29 28,38 29,48 C30,58 37,68 47,73 C49,75 51,76 53,77 C51,78 50,79 48,80 Z M65,77 C69,71 72,62 71,52 C70,42 63,32 53,27 C51,25 49,24 47,23 C49,22 50,21 52,20 C68,22 78,35 78,50 C78,59 73,71 65,77 Z" />
      </svg>
      <svg className="floating-bean bean-3" viewBox="0 0 100 100" fill="currentColor" style={{ color: 'var(--text-muted)', opacity: 0.3 }}>
        <path d="M50,15 C25,15 15,35 15,50 C15,68 30,85 50,85 C75,85 85,65 85,50 C85,32 70,15 50,15 Z M48,80 C32,78 22,65 22,50 C22,41 27,29 35,23 C31,29 28,38 29,48 C30,58 37,68 47,73 C49,75 51,76 53,77 C51,78 50,79 48,80 Z M65,77 C69,71 72,62 71,52 C70,42 63,32 53,27 C51,25 49,24 47,23 C49,22 50,21 52,20 C68,22 78,35 78,50 C78,59 73,71 65,77 Z" />
      </svg>

      <div className="container">
        <div className="grid-2">
          {/* Left Column: Text & Content Reveal */}
          <ScrollReveal animation="slide-right">
            <div>
              <span className="hero-subtitle">Est. 2026 • Artisanal Cafe</span>
              <h1 className="hero-title">
                Crafting The Perfect <br />
                <span>Cup of Comfort</span> <br />
                For Your Soul
              </h1>
              <p className="hero-description">
                Step inside our warm sanctuary where aromatic, freshly ground beans meet modern roasting mastery. Every cup tells a story of sustainable sourcing, craftsmanship, and pure sensory joy.
              </p>
              <div className="hero-ctas">
                <a 
                  href="#menu" 
                  className="btn btn-primary" 
                  onClick={(e) => handleScrollTo(e, 'menu')}
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="btn-icon-right" size={18} />
                </a>
                <a 
                  href="#simulator" 
                  className="btn btn-secondary" 
                  onClick={(e) => handleScrollTo(e, 'simulator')}
                >
                  <span>Craft a Brew</span>
                  <Sparkles size={18} style={{ color: 'var(--accent)' }} />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Visual Scaling Reveal */}
          <ScrollReveal animation="scale-up" delay={200}>
            <div className="hero-graphic-container">
              <div className="hero-glow-radial"></div>
              <div className="hero-glow-ring"></div>
              
              <div 
                className={`hero-image-wrapper glass-panel animate-float ${isPouring ? 'accent-glow' : ''}`}
                style={{ 
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: isPouring ? 'scale(0.95) translateY(-5px)' : ''
                }}
                onClick={handleCupClick}
              >
                {/* Steaming Coffee Cup Graphic */}
                <div className="steam-container">
                  <div className="steam-line"></div>
                  <div className="steam-line"></div>
                  <div className="steam-line"></div>
                </div>

                {/* Cup Graphics */}
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Coffee 
                    size={120} 
                    strokeWidth={1}
                    style={{ 
                      color: isPouring ? 'var(--accent)' : 'var(--text-primary)',
                      filter: isPouring ? 'drop-shadow(0 0 15px var(--accent))' : 'none',
                      transition: 'all 0.5s ease'
                    }} 
                  />
                  <div 
                    style={{ 
                      marginTop: '15px', 
                      fontSize: '0.8rem', 
                      textTransform: 'uppercase', 
                      letterSpacing: '2px', 
                      fontWeight: 700,
                      color: 'var(--text-muted)'
                    }}
                  >
                    {clickCount === 0 ? 'Click to brew' : `Brews made: ${clickCount}`}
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
