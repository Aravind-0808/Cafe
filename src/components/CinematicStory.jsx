import React from 'react';
import { Compass, Cpu, Droplet, Flame, Globe, Sparkles, Trophy } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

/**
 * CinematicStory Component
 * Overlay panels containing the 7 luxury coffee roasting chapters.
 * Set up as full-viewport (100vh) containers with alternating alignments.
 */
export default function CinematicStory() {
  
  const chapters = [
    {
      id: 'origin',
      icon: <Compass size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 01 • VOLCANIC SOURCE',
      title: 'Artisanal Sourcing at 2,200 Meters',
      desc: 'Our journey begins in the mineral-rich, volcanic highlands where cool mist preserves the moisture of premium Arabica cherries. Slow-ripened and hand-harvested by local micro-lot farmers, every cherry inherits a legacy of altitude and organic heritage.',
      stats: [
        { label: 'ALTITUDE', val: '2,200m' },
        { label: 'SOIL TYPE', val: 'Volcanic Ash' },
        { label: 'HARVEST', val: '100% Hand-Picked' }
      ],
      align: 'left'
    },
    {
      id: 'selection',
      icon: <Trophy size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 02 • DENSIOMETRIC SORTING',
      title: 'The Search for Perfect Density',
      desc: 'Only the top 1% of harvested beans satisfy our rigorous calibration. Using optical density sorters and moisture analysis, we select beans of homogeneous volume to ensure heat transfers perfectly during roasting. Quality is not a metric, it is an obsession.',
      stats: [
        { label: 'SELECTION RATE', val: 'Top 1.2%' },
        { label: 'MOISTURE RATIO', val: '10.8%' },
        { label: 'DEFECT COUNT', val: '0.00%' }
      ],
      align: 'right'
    },
    {
      id: 'roasting',
      icon: <Flame size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 03 • THERMAL KINETICS',
      title: 'Computer-Aided Roast Telemetry',
      desc: 'Inside our micro-roaster, heat flows are tracked at a millisecond frequency. We map the rate of rise (RoR) mathematically to trigger the "First Crack" precisely, caramelizing complex organic sugars into deep, sweet, and low-acidic flavor compounds.',
      stats: [
        { label: 'CHARGE TEMP', val: '198 °C' },
        { label: 'ROST TIME', val: '11:42 Min' },
        { label: 'DRUM SPEED', val: '52 RPM' }
      ],
      align: 'left'
    },
    {
      id: 'brewing',
      icon: <Cpu size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 04 • HYDRO-FLUID PRECISION',
      title: 'The Golden Extraction Ratio',
      desc: 'We extract coffee under precise atmospheric conditions. Using water filtered down to 50 TDS (Total Dissolved Solids) at an exact 93.8°C, our 9-bar pressure bars push hot micro-flows to compile a perfect TDS strength of 1.38% inside your cup.',
      stats: [
        { label: 'WATER TDS', val: '50 ppm' },
        { label: 'TEMP ACCURACY', val: '± 0.2 °C' },
        { label: 'FLOW VELOCITY', val: '2.2 ml/s' }
      ],
      align: 'right'
    },
    {
      id: 'flavor',
      icon: <Sparkles size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 05 • SENSORY CHEMISTRY',
      title: 'Aromatic Profile Calibration',
      desc: 'A complex compound orchestra. Every roast releases distinct sensory notes — our signature draft delivers a base of wild lavender and jasmine, followed by a heavy body of caramelized dark Madagascar cocoa and a delicate toasted hazelnut finish.',
      stats: [
        { label: 'AROMA SCORE', val: '92.4' },
        { label: 'FLAVOR TONES', val: 'Lavender, Cocoa' },
        { label: 'BODY TEXTURE', val: 'Silky / Heavy' }
      ],
      align: 'left'
    },
    {
      id: 'sustainability',
      icon: <Globe size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 06 • ECOLOGICAL LEGACY',
      title: 'Carbon-Neutral Coffee Sourcing',
      desc: 'Luxury is nothing without integrity. We pledge 100% direct-trade contracts, paying our growers 45% above fair-trade standards. Our roasting lab operates completely on zero-emission solar drum heaters, tracing our carbon footprint from bean to final draft.',
      stats: [
        { label: 'TRADE PREMIUM', val: '+45%' },
        { label: 'EMISSIONS', val: 'Net Zero' },
        { label: 'FARM TRACE', val: '100% Transparent' }
      ],
      align: 'right'
    },
    {
      id: 'finalshowcase',
      icon: <Droplet size={24} className="chapter-icon" />,
      subtitle: 'CHAPTER 07 • THE SIGNATURE CUP',
      title: 'Experience the Luxury of Comfort',
      desc: 'Our mathematical craft culminating in a sensory masterpiece. Scroll below to customize your custom recipe, order a premium roast parcel to your doorstep, or book a cozy seat in our luxury roasting deck.',
      stats: [
        { label: 'CUPS SERVED', val: '12k+' },
        { label: 'ROAST STYLE', val: 'Signature' },
        { label: 'RATING', val: '4.98 / 5.0' }
      ],
      align: 'center'
    }
  ];

  return (
    <div className="cinematic-overlay-story">
      {chapters.map((ch, index) => (
        <section 
          key={ch.id} 
          id={`story-${ch.id}`} 
          className={`story-chapter-section align-${ch.align}`}
        >
          <div className="container">
            <ScrollReveal 
              animation={ch.align === 'left' ? 'slide-right' : ch.align === 'right' ? 'slide-left' : 'scale-up'}
              delay={150}
              duration={1000}
              threshold={0.25}
              once={false}
            >
              <div className="story-card glass-panel">
                <div className="chapter-badge">
                  {ch.icon}
                  <span>{ch.subtitle}</span>
                </div>
                
                <h2 className="chapter-title">{ch.title}</h2>
                <p className="chapter-description">{ch.desc}</p>
                
                {/* Stats grid inside card */}
                <div className="chapter-stats-grid">
                  {ch.stats.map((s, sIdx) => (
                    <div key={sIdx} className="chapter-stat-item">
                      <span className="chapter-stat-label">{s.label}</span>
                      <span className="chapter-stat-val">{s.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ))}
    </div>
  );
}
