import React, { useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { 
  ShoppingBag, 
  RefreshCw, 
  Layers, 
  Trophy, 
  User, 
  Star, 
  Award, 
  ChevronRight, 
  Zap, 
  Coffee, 
  Sparkles, 
  Check, 
  HelpCircle, 
  ArrowLeft, 
  ClipboardList, 
  Copy, 
  CheckCircle,
  PlayCircle
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Simulator() {
  const { addToCart } = useCart();
  
  // Tabs & Game Loop States
  // activeTab: 'freeplay' | 'challenge'
  const [activeTab, setActiveTab] = useState('freeplay');
  
  // gameState: 'lobby' | 'crafting' | 'brewing' | 'results' | 'delivered'
  const [gameState, setGameState] = useState('freeplay'); // Default to freeplay when activeTab is freeplay
  
  const [base, setBase] = useState('espresso');
  const [milk, setMilk] = useState('oat');
  const [syrup, setSyrup] = useState('caramel');
  
  // Game states
  const [activeGuest, setActiveGuest] = useState(null);
  const [showBlueprint, setShowBlueprint] = useState(false);
  const [needleValue, setNeedleValue] = useState(0);
  const [finalPressure, setFinalPressure] = useState(0);
  const [calculatedScore, setCalculatedScore] = useState(0);
  const [copied, setCopied] = useState(false);

  // VIP Guest Database
  const guests = [
    {
      id: 'sophia',
      name: 'Sophia Vance',
      role: 'Fashion Director',
      avatar: 'SV',
      avatarColor: '#ac9bd5',
      request: 'Something floral and smooth to spark creativity. Perhaps a delicate lavender matcha with rich sweet cream.',
      quote: '"Coffee is high fashion for the senses. Show me a masterpiece!"',
      target: { base: 'matcha', milk: 'cream', syrup: 'lavender' },
      rewardCode: 'CREATIVEFLOW15'
    },
    {
      id: 'marcus',
      name: 'Marcus Sterling',
      role: 'Venture Capitalist',
      avatar: 'MS',
      avatarColor: '#8b684c',
      request: 'I need a bold, clean morning kickstart. A double espresso with creamy oat milk, no extra sweetness.',
      quote: '"Time is money, but quality coffee is a sound investment. Brew it right."',
      target: { base: 'espresso', milk: 'oat', syrup: 'none' },
      rewardCode: 'VENTUREGOLD15'
    },
    {
      id: 'elena',
      name: 'Dr. Elena Rostova',
      role: 'Quantum Physicist',
      avatar: 'ER',
      avatarColor: '#d58c42',
      request: 'A slow-steeped, highly energized equation. Smooth cold brew layered with sweet cream and golden caramel syrup.',
      quote: '"Coffee is a state change from exhaustion to genius. Let’s calibrate the extraction."',
      target: { base: 'coldbrew', milk: 'cream', syrup: 'caramel' },
      rewardCode: 'QUANTUMCREMA15'
    },
    {
      id: 'liam',
      name: 'Liam Thorne',
      role: 'Architect',
      avatar: 'LT',
      avatarColor: '#3c6e47',
      request: 'Structure and balance. A classic rich espresso base softened with whole milk and the deep aroma of Madagascar vanilla.',
      quote: '"A perfect beverage is like a perfect building: clean foundation, elegant finish."',
      target: { base: 'espresso', milk: 'whole', syrup: 'vanilla' },
      rewardCode: 'STRUCTURAL15'
    }
  ];

  const bases = [
    { id: 'espresso', name: 'Double Espresso', color: '#381e0f', desc: 'Rich, full-bodied extraction of roasted premium Arabica beans.' },
    { id: 'coldbrew', name: 'Cold Brew', color: '#1a0b05', desc: '18-hour slow steeped specialty roast, exceptionally smooth and bold.' },
    { id: 'matcha', name: 'Ceremonial Matcha', color: '#3c6e47', desc: 'Whisked organic stone-ground Uji matcha green tea base.' }
  ];

  const milks = [
    { id: 'none', name: 'No Milk (Black)', color: 'transparent' },
    { id: 'whole', name: 'Whole Milk', color: '#faf6f0' },
    { id: 'oat', name: 'Oat Milk', color: '#ede3d5' },
    { id: 'almond', name: 'Almond Milk', color: '#f5edd6' },
    { id: 'cream', name: 'Sweet Cream', color: '#fffdf5' }
  ];

  const syrups = [
    { id: 'none', name: 'No Syrup', color: 'transparent' },
    { id: 'caramel', name: 'Golden Caramel', color: '#d58c42' },
    { id: 'lavender', name: 'Wild Lavender', color: '#ac9bd5' },
    { id: 'vanilla', name: 'Madagascar Vanilla', color: '#faebcd' },
    { id: 'hazelnut', name: 'Toasted Hazelnut', color: '#8b684c' }
  ];

  // Tab switching management
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'freeplay') {
      setGameState('freeplay');
      setActiveGuest(null);
    } else {
      setGameState('lobby');
      setActiveGuest(null);
    }
    handleReset();
  };

  // Dynamic Liquid Layer Height Calculations
  const getHeights = () => {
    const hasMilk = milk !== 'none';
    const hasSyrup = syrup !== 'none';

    if (!hasMilk && !hasSyrup) {
      return { base: '100%', milk: '0%', syrup: '0%' };
    }
    if (hasMilk && !hasSyrup) {
      return { base: '50%', milk: '50%', syrup: '0%' };
    }
    if (!hasMilk && hasSyrup) {
      return { base: '85%', milk: '0%', syrup: '15%' };
    }
    return { base: '45%', milk: '40%', syrup: '15%' };
  };

  const heights = getHeights();
  const activeBase = bases.find(b => b.id === base) || bases[0];
  const activeMilk = milks.find(m => m.id === milk) || milks[0];
  const activeSyrup = syrups.find(s => s.id === syrup) || syrups[0];

  // Custom Drink Name Generator
  const generateDrinkName = () => {
    let parts = [];
    if (syrup !== 'none') parts.push(activeSyrup.name.split(' ').slice(-1)[0]);
    if (milk !== 'none') parts.push(activeMilk.name.split(' ').slice(0, 1)[0]);
    parts.push(activeBase.name);
    
    // Add Game Medal Tag if relevant
    if (activeTab === 'challenge' && gameState === 'delivered' && calculatedScore >= 95) {
      return `🏆 [Grand Master] ${parts.join(' ')}`;
    }
    return `The ${parts.join(' ')}`;
  };

  const handleReset = () => {
    setBase('espresso');
    setMilk('oat');
    setSyrup('caramel');
    setShowBlueprint(false);
    setCopied(false);
  };

  const handleAcceptChallenge = (guest) => {
    setActiveGuest(guest);
    setGameState('crafting');
    handleReset();
  };

  // Needle sweeping for the pressure minigame
  useEffect(() => {
    let timer;
    if (gameState === 'brewing') {
      let currentVal = 0;
      let goingUp = true;
      timer = setInterval(() => {
        let step = 0.35 + Math.random() * 0.15; // Natural variation in sweeping speed
        if (goingUp) {
          currentVal += step;
          if (currentVal >= 15) {
            currentVal = 15;
            goingUp = false;
          }
        } else {
          currentVal -= step;
          if (currentVal <= 0) {
            currentVal = 0;
            goingUp = true;
          }
        }
        setNeedleValue(currentVal);
      }, 16); // Smooth 60fps sweep
    }
    return () => clearInterval(timer);
  }, [gameState]);

  // Pull Lever & Trigger Sensory Evaluation
  const handlePullLever = () => {
    const finalVal = Math.round(needleValue * 10) / 10;
    setFinalPressure(finalVal);
    
    // Calculate Score
    let score = 0;
    
    if (activeTab === 'challenge' && activeGuest) {
      // Check recipe match
      const baseMatched = base === activeGuest.target.base;
      const milkMatched = milk === activeGuest.target.milk;
      const syrupMatched = syrup === activeGuest.target.syrup;
      
      if (baseMatched) score += 30;
      if (milkMatched) score += 30;
      if (syrupMatched) score += 30;
      
      // Extraction Pressure evaluation (Perfect is 9.0 to 11.0 bars)
      if (finalVal >= 9.0 && finalVal <= 11.0) {
        score += 10; // Perfect extraction sweet spot
      } else if ((finalVal >= 8.0 && finalVal < 9.0) || (finalVal > 11.0 && finalVal <= 12.0)) {
        score += 7;  // Near miss
      } else if ((finalVal >= 6.0 && finalVal < 8.0) || (finalVal > 12.0 && finalVal <= 13.5)) {
        score += 4;  // Over/under extracted
      } else {
        score += 1;  // Bad pull
      }
    } else {
      // Free play brewing score (based purely on extraction skill)
      score = 90;
      if (finalVal >= 9.0 && finalVal <= 11.0) {
        score += 10;
      } else if ((finalVal >= 8.0 && finalVal < 9.0) || (finalVal > 11.0 && finalVal <= 12.0)) {
        score += 7;
      } else if ((finalVal >= 6.0 && finalVal < 8.0) || (finalVal > 12.0 && finalVal <= 13.5)) {
        score += 4;
      } else {
        score += 1;
      }
    }
    
    setCalculatedScore(score);
    setGameState('results');
  };

  const handleDeliverToGuest = () => {
    setGameState('delivered');
  };

  const handleCopyCode = () => {
    if (activeGuest) {
      navigator.clipboard.writeText(activeGuest.rewardCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOrderRecipe = () => {
    const isGoldMaster = activeTab === 'challenge' && calculatedScore >= 95;
    const customItem = {
      id: `custom-${Date.now()}`,
      name: generateDrinkName(),
      price: isGoldMaster ? 6.37 : 7.50, // 15% discount for Gold Master Baristas!
      image: '/assets/coffee_brewing.png',
      category: 'signature',
      isCustom: true,
      details: {
        base: activeBase.name,
        milk: activeMilk.name,
        syrup: activeSyrup.name,
        score: calculatedScore,
        pressure: finalPressure,
        medal: calculatedScore >= 95 ? 'Gold' : calculatedScore >= 80 ? 'Silver' : 'Bronze'
      }
    };
    addToCart(customItem);
  };

  // Feedback Text Generator
  const getFeedbackMessage = () => {
    if (activeTab === 'freeplay') {
      if (finalPressure >= 9.0 && finalPressure <= 11.0) {
        return "Breathtaking extraction! You pulled the lever at exactly the optimum pressure. The resulting espresso features perfect honey-colored crema and maximum aromatic sweet notes.";
      }
      if (finalPressure < 9.0) {
        return `Under-extracted (${finalPressure} Bars). The water flowed too quickly through the coffee bed, resulting in a sour, thin body with weak crema. Aim for the 9-11 bar zone next time!`;
      }
      return `Over-extracted (${finalPressure} Bars). Excessive pressure crushed the delicate aromatic oils, introducing harsh bitterness and a burnt wood flavor. Pull slightly earlier!`;
    }

    if (!activeGuest) return '';
    
    const baseMatched = base === activeGuest.target.base;
    const milkMatched = milk === activeGuest.target.milk;
    const syrupMatched = syrup === activeGuest.target.syrup;

    if (!baseMatched) {
      return `Sensor Alert: Base Mismatch! ${activeGuest.name} ordered a drink with a ${bases.find(b => b.id === activeGuest.target.base)?.name} foundation, but you used ${activeBase.name}. The density is completely off-balance!`;
    }
    if (!milkMatched) {
      return `Sensor Alert: Milk Mismatch! ${activeGuest.name} expected ${milks.find(m => m.id === activeGuest.target.milk)?.name} to create the proper texture, but you served ${activeMilk.name}.`;
    }
    if (!syrupMatched) {
      return `Sensor Alert: Sweetener Mismatch! The flavor profile lacks coherence. You used ${activeSyrup.name} instead of the requested ${syrups.find(s => s.id === activeGuest.target.syrup)?.name}.`;
    }

    // Recipe is correct, evaluate pressure
    if (finalPressure >= 9.0 && finalPressure <= 11.0) {
      return `Perfect Masterpiece! The recipe is flawlessly matched, and your ${finalPressure} bar extraction is standard-defining. A textbook performance that unlocks our highest honor!`;
    }
    if (finalPressure < 9.0) {
      return `So close! Your recipe is 100% correct, but the extraction pressure of ${finalPressure} bars was slightly low (under-extraction). This leaves the texture slightly thin and sour. Retighten your grind!`;
    }
    return `Almost there! The ingredient combination is flawless, but the high pressure of ${finalPressure} bars (over-extraction) scalded the extraction, leading to a bitter, heavy aftertaste. Pull the lever sooner!`;
  };

  return (
    <section id="simulator" className="simulator-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <ScrollReveal animation="fade-up">
            <span className="section-subtitle">Aroma Brewing Academy</span>
            <h2 className="section-title">The Master Barista Workshop</h2>
          </ScrollReveal>
        </div>

        {/* Premium Mode Switcher Tabs */}
        <div className="barista-tabs-wrapper">
          <button 
            className={`barista-tab-btn ${activeTab === 'freeplay' ? 'active' : ''}`}
            onClick={() => handleTabChange('freeplay')}
          >
            <Coffee size={18} />
            <span>Bespoke Crafting</span>
          </button>
          <button 
            className={`barista-tab-btn ${activeTab === 'challenge' ? 'active' : ''}`}
            onClick={() => handleTabChange('challenge')}
          >
            <Trophy size={18} />
            <span>Barista Challenge</span>
          </button>
        </div>

        <div className="simulator-container">
          
          {/* ==================== CHALLENGE LOBBY STATE ==================== */}
          {activeTab === 'challenge' && gameState === 'lobby' && (
            <ScrollReveal animation="fade-in">
              <div className="barista-lobby">
                <div className="lobby-intro">
                  <Award size={32} className="gold-medal-glow" />
                  <h3>Guest Order Terminal</h3>
                  <p>Our VIP guests have arrived at the espresso bar. Review their precise flavor profiles, accept an order challenge, and craft a masterwork to unlock 15% discount rewards!</p>
                </div>

                <div className="guests-deck">
                  {guests.map((g) => (
                    <div key={g.id} className="guest-card">
                      <div className="guest-header">
                        <div className="guest-avatar" style={{ backgroundColor: g.avatarColor }}>
                          {g.avatar}
                        </div>
                        <div className="guest-meta">
                          <h4>{g.name}</h4>
                          <span>{g.role}</span>
                        </div>
                      </div>
                      <div className="guest-body">
                        <p className="guest-request-bubble">{g.request}</p>
                        <span className="recipe-target-hint">
                          Requires: {bases.find(b => b.id === g.target.base)?.name} base
                        </span>
                      </div>
                      <button 
                        className="btn btn-primary guest-accept-btn"
                        onClick={() => handleAcceptChallenge(g)}
                      >
                        <span>Accept Challenge</span>
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* ==================== CRAFTING / BREWING LAYOUT STATE ==================== */}
          {((activeTab === 'freeplay') || (activeTab === 'challenge' && gameState !== 'lobby')) && (
            <div className="simulator-layout">
              
              {/* Left Column: Interactive Controls */}
              <ScrollReveal animation="slide-right">
                <div className="sim-controls">
                  
                  {/* VIP Challenge Header pinned at top */}
                  {activeTab === 'challenge' && activeGuest && (
                    <div className="active-challenge-hud">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button 
                          className="back-lobby-btn"
                          onClick={() => setGameState('lobby')}
                        >
                          <ArrowLeft size={16} />
                          <span>Lobby</span>
                        </button>
                        <div className="challenge-timer-badge">
                          <Zap size={14} style={{ color: '#d4af37' }} />
                          <span>VIP Challenge</span>
                        </div>
                      </div>
                      <div className="hud-guest-row">
                        <div className="guest-avatar small" style={{ backgroundColor: activeGuest.avatarColor }}>
                          {activeGuest.avatar}
                        </div>
                        <div>
                          <h5>{activeGuest.name}’s Request</h5>
                          <p>{activeGuest.quote}</p>
                        </div>
                      </div>

                      {/* Toggle Blueprint Helper */}
                      <button 
                        className={`blueprint-toggle-btn ${showBlueprint ? 'active' : ''}`}
                        onClick={() => setShowBlueprint(!showBlueprint)}
                      >
                        <ClipboardList size={14} />
                        <span>{showBlueprint ? 'Hide Recipe Blueprint' : 'Show Recipe Blueprint'}</span>
                      </button>

                      {showBlueprint && (
                        <div className="blueprint-box">
                          <strong>Target Ingredients:</strong>
                          <ul>
                            <li>Base: {bases.find(b => b.id === activeGuest.target.base)?.name}</li>
                            <li>Milk: {milks.find(m => m.id === activeGuest.target.milk)?.name}</li>
                            <li>Syrup: {syrups.find(s => s.id === activeGuest.target.syrup)?.name}</li>
                          </ul>
                          <span className="blueprint-tip">Extraction Zone: 9.0 to 11.0 Bars of pressure.</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Standard options: Hidden when brewing or showing results for focus */}
                  {gameState !== 'brewing' && gameState !== 'results' && gameState !== 'delivered' && (
                    <>
                      {/* Option 1: Base */}
                      <div className="control-group">
                        <h3>
                          <Layers className="control-icon" size={18} />
                          <span>1. Choose Coffee Base</span>
                        </h3>
                        <div className="options-row">
                          {bases.map(b => (
                            <button
                              key={b.id}
                              className={`option-select-btn ${base === b.id ? 'active' : ''}`}
                              onClick={() => setBase(b.id)}
                            >
                              {b.name}
                            </button>
                          ))}
                        </div>
                        <p style={{ fontSize: '0.8rem', marginTop: '8px', color: 'var(--text-muted)' }}>
                          {activeBase.desc}
                        </p>
                      </div>

                      {/* Option 2: Milk */}
                      <div className="control-group">
                        <h3>
                          <Layers className="control-icon" size={18} />
                          <span>2. Add Steamed Milk</span>
                        </h3>
                        <div className="options-row">
                          {milks.map(m => (
                            <button
                              key={m.id}
                              className={`option-select-btn ${milk === m.id ? 'active' : ''}`}
                              onClick={() => setMilk(m.id)}
                            >
                              {m.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Option 3: Syrup */}
                      <div className="control-group">
                        <h3>
                          <Layers className="control-icon" size={18} />
                          <span>3. Drizzle Gourmet Syrup</span>
                        </h3>
                        <div className="options-row">
                          {syrups.map(s => (
                            <button
                              key={s.id}
                              className={`option-select-btn ${syrup === s.id ? 'active' : ''}`}
                              onClick={() => setSyrup(s.id)}
                            >
                              {s.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
                        <button 
                          className="btn btn-primary" 
                          style={{ flexGrow: 1 }}
                          onClick={() => setGameState('brewing')}
                        >
                          <PlayCircle size={18} />
                          <span>Initiate Extraction</span>
                        </button>
                        <button className="btn btn-secondary" onClick={handleReset} title="Reset Creator">
                          <RefreshCw size={18} />
                        </button>
                      </div>
                    </>
                  )}

                  {/* ==================== INTERACTIVE BREWING PRESSURE MINIGAME ==================== */}
                  {gameState === 'brewing' && (
                    <div className="barista-brewing-station">
                      <div className="station-header">
                        <Zap size={20} className="gold-medal-glow" />
                        <h4>Manual Espresso Lever Station</h4>
                      </div>
                      
                      <p className="station-intro">
                        The boiler is heating! Press the lever at the precise moment the pressure needle lands in the highlighted gold **Golden Extraction Zone (9-11 Bars)** to ensure a sweet, aromatic extraction.
                      </p>

                      {/* Virtual Analog Gauge */}
                      <div className="pressure-dial-wrapper">
                        <div className="gauge-track">
                          {/* Golden sweet spot arc highlight (roughly 18 to 42 degrees) */}
                          <div className="gauge-golden-zone"></div>
                          
                          {/* Needle */}
                          <div 
                            className="gauge-needle"
                            style={{ transform: `rotate(${(needleValue / 15) * 180 - 90}deg)` }}
                          ></div>
                          
                          {/* Pin pivot */}
                          <div className="gauge-pin"></div>
                        </div>

                        {/* Readout panel */}
                        <div className="gauge-readout">
                          <span className="gauge-num">{needleValue.toFixed(1)}</span>
                          <span className="gauge-lbl">BARS OF PRESSURE</span>
                        </div>
                      </div>

                      <div className="bars-scale">
                        <span>0 Bars</span>
                        <span style={{ color: '#d4af37', fontWeight: 'bold' }}>9-11 Golden Zone</span>
                        <span>15 Bars</span>
                      </div>

                      <button 
                        className="btn btn-primary lever-pull-btn animate-pulse"
                        onClick={handlePullLever}
                      >
                        <Coffee size={20} />
                        <span>PULL EXTRACTION LEVER</span>
                      </button>
                    </div>
                  )}

                  {/* ==================== SENSORY EVALUATION & RESULT CARD ==================== */}
                  {gameState === 'results' && (
                    <div className="grade-card-overlay">
                      <div className="grade-header">
                        <Award size={28} className="gold-medal-glow" />
                        <div>
                          <h4>Aroma & Co. Sensory Grade Card</h4>
                          <span>Quality Assurance Certification</span>
                        </div>
                      </div>

                      <div className="grade-body">
                        
                        {/* Score and Medal Row */}
                        <div className="score-summary-row">
                          <div className="score-ring">
                            <span className="score-val">{calculatedScore}</span>
                            <span className="score-max">/100 pts</span>
                          </div>
                          
                          <div className="medal-badge">
                            {calculatedScore >= 95 ? (
                              <>
                                <Award size={36} style={{ color: '#d4af37' }} className="gold-medal-glow" />
                                <div>
                                  <h5 style={{ color: '#d4af37' }}>Grand Master Barista</h5>
                                  <span>Gold Extraction Honor</span>
                                </div>
                              </>
                            ) : calculatedScore >= 80 ? (
                              <>
                                <Award size={36} style={{ color: '#c0c0c0' }} />
                                <div>
                                  <h5 style={{ color: '#c0c0c0' }}>Artisan Craftsman</h5>
                                  <span>Silver Extraction Honor</span>
                                </div>
                              </>
                            ) : (
                              <>
                                <Award size={36} style={{ color: '#cd7f32' }} />
                                <div>
                                  <h5 style={{ color: '#cd7f32' }}>Apprentice Barista</h5>
                                  <span>Bronze Extraction Honor</span>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Extraction Details */}
                        <div className="extraction-telemetry-box">
                          <div className="telemetry-item">
                            <span>Boiler Pressure</span>
                            <strong>{finalPressure} Bars</strong>
                          </div>
                          <div className="telemetry-item">
                            <span>Extraction Rate</span>
                            <strong>{finalPressure >= 9 && finalPressure <= 11 ? 'Perfect (Sweet)' : finalPressure < 9 ? 'Under-extracted' : 'Over-extracted'}</strong>
                          </div>
                        </div>

                        {/* Professional Sensory Review */}
                        <div className="sensory-critique-box">
                          <h5>Sensory Review</h5>
                          <p>{getFeedbackMessage()}</p>
                        </div>
                      </div>

                      <div className="grade-actions">
                        {activeTab === 'challenge' ? (
                          <button 
                            className="btn btn-primary"
                            onClick={handleDeliverToGuest}
                          >
                            <Sparkles size={16} />
                            <span>Deliver to Guest</span>
                          </button>
                        ) : (
                          <button 
                            className="btn btn-primary"
                            onClick={handleOrderRecipe}
                          >
                            <ShoppingBag size={16} />
                            <span>Order Bespoke Blend ($7.50)</span>
                          </button>
                        )}
                        <button 
                          className="btn btn-secondary"
                          onClick={() => setGameState('crafting')}
                        >
                          <RefreshCw size={16} />
                          <span>Re-Brew / Tweak</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ==================== DELIVERED SUCCESS SCREEN ==================== */}
                  {gameState === 'delivered' && activeGuest && (
                    <div className="delivered-success-screen">
                      <div className="success-header-gild">
                        <CheckCircle size={48} className="success-icon-sparkle" />
                        <h4>Masterwork Successfully Delivered!</h4>
                        <p>{activeGuest.name} took a sip, smiled, and evaluated the cup...</p>
                      </div>

                      <blockquote className="guest-success-quote">
                        {calculatedScore >= 95 ? (
                          <span>"Incredible! Absolutely flawless. The floral elements combine perfectly, and the extraction has no bitterness. This is standard-defining craftsmanship!"</span>
                        ) : calculatedScore >= 80 ? (
                          <span>"Mm, yes, very delicious. The layers are correct, though the extraction could be a tiny bit sweeter. Quite a pleasant experience indeed!"</span>
                        ) : (
                          <span>"Interesting... it has a pleasant warmth, but some ingredients are misaligned or the extraction was a bit sour. A decent attempt, keep practicing!"</span>
                        )}
                      </blockquote>

                      {/* VIP Reward Unlocked Box */}
                      {calculatedScore >= 95 ? (
                        <div className="vip-coupon-unlocked">
                          <Award size={20} className="gold-medal-glow" />
                          <div>
                            <h5>VIP Reward Unlocked!</h5>
                            <p>As a Grand Master Barista, you have unlocked 15% off your real catalog purchases today.</p>
                          </div>
                          
                          <div className="coupon-code-box">
                            <code>{activeGuest.rewardCode}</code>
                            <button 
                              className="copy-coupon-btn" 
                              onClick={handleCopyCode}
                              title="Copy Coupon"
                            >
                              {copied ? <Check size={14} /> : <Copy size={14} />}
                              <span>{copied ? 'Copied' : 'Copy'}</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="apprentice-notice">
                          *Aim for a <strong>Grand Master Barista score (95+)</strong> to unlock custom VIP roastery discount promo codes!*
                        </p>
                      )}

                      <div className="delivered-actions-row">
                        {calculatedScore >= 95 && (
                          <button 
                            className="btn btn-primary"
                            onClick={handleOrderRecipe}
                          >
                            <ShoppingBag size={16} />
                            <span>Order for Yourself (15% Off - $6.37)</span>
                          </button>
                        )}
                        <button 
                          className="btn btn-secondary"
                          onClick={() => setGameState('lobby')}
                        >
                          <ArrowLeft size={16} />
                          <span>Back to Guest Lobby</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </ScrollReveal>

              {/* Right Column: Visual Cup Render */}
              <ScrollReveal animation="slide-left" delay={200}>
                <div className="sim-visualizer">
                  <div className="cup-stage">
                    
                    {/* Steam Rising Animation */}
                    <div className="steam-stage">
                      <div className={`steam-container ${gameState === 'brewing' ? 'active-puff' : ''}`} style={{ top: '10px' }}>
                        <div className="steam-line"></div>
                        <div className="steam-line"></div>
                        <div className="steam-line"></div>
                      </div>
                    </div>

                    {/* Cup Outline */}
                    <div className="coffee-cup">
                      
                      {/* Base Layer */}
                      <div 
                        className="liquid-layer base-layer" 
                        style={{ 
                          height: heights.base,
                          backgroundColor: activeBase.color 
                        }}
                      >
                        {gameState === 'brewing' && <div className="liquid-pouring-ripple"></div>}
                      </div>

                      {/* Milk Layer */}
                      {milk !== 'none' && (
                        <div 
                          className="liquid-layer milk-layer" 
                          style={{ 
                            height: heights.milk,
                            backgroundColor: activeMilk.color
                          }}
                        >
                          {gameState === 'brewing' && <div className="liquid-pouring-ripple"></div>}
                        </div>
                      )}

                      {/* Syrup Layer */}
                      {syrup !== 'none' && (
                        <div 
                          className="liquid-layer syrup-layer" 
                          style={{ 
                            height: heights.syrup,
                            backgroundColor: activeSyrup.color
                          }}
                        >
                          {gameState === 'brewing' && <div className="liquid-pouring-ripple"></div>}
                        </div>
                      )}

                      {/* Glossy Cup Reflection */}
                      <div className="cup-reflection"></div>
                    </div>

                    {/* Mug Handle */}
                    <div className="cup-handle"></div>

                  </div>

                  {/* Status Board */}
                  <div className="brew-status-board">
                    <h4>Procedural Name</h4>
                    <div className="custom-drink-name">{generateDrinkName()}</div>
                    <div className="drink-recipe-notes">
                      {base === 'matcha' ? 'Matcha' : 'Brew'} base with {milk === 'none' ? 'no milk' : activeMilk.name.toLowerCase()} 
                      {syrup === 'none' ? ' and no syrup sweeteners.' : ` and a sweet layer of ${activeSyrup.name.toLowerCase()}.`}
                    </div>
                  </div>

                </div>
              </ScrollReveal>

            </div>
          )}
        </div>
      </div>
    </section>
  );
}
