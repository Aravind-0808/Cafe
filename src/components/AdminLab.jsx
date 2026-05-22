import React, { useState, useEffect } from 'react';
import ThreeViewport from './ThreeViewport';
import { Play, Pause, RotateCcw, Leaf } from 'lucide-react';

export default function AdminLab() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Simulation loop for autoplay scroll percent
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setScrollPercent((prev) => {
        const next = prev + 0.003;
        return next > 1 ? 0 : next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="admin-lab-page">
      <ThreeViewport scrollPercent={scrollPercent} />

      {/* Interactive lab controller panel overlay */}
      <div className="lab-control-panel glass-panel">
        <div className="lab-panel-header">
          <Leaf className="logo-gold animate-float" size={20} />
          <h4>SENSORY ROASTING DECK</h4>
        </div>

        <div className="lab-divider"></div>

        <p className="lab-panel-desc">
          Calibrate the organic sensory roasting simulation. Manually scrub the organic bean roasting path or initiate the automated natural cycle.
        </p>

        {/* Scrub Controller */}
        <div className="lab-control-group">
          <div className="slider-label-row">
            <span className="hud-label">ROASTING DEVELOPMENT</span>
            <span className="hud-val highlight-gold">{(scrollPercent * 100).toFixed(0)}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.002"
            value={scrollPercent} 
            onChange={(e) => {
              setScrollPercent(parseFloat(e.target.value));
              setIsPlaying(false); // Stop autoplay when scrubbing
            }}
            className="hud-slider-input"
          />
        </div>

        {/* Actions Row */}
        <div className="lab-action-buttons">
          <button 
            className={`btn ${isPlaying ? 'btn-secondary' : 'btn-primary'}`} 
            onClick={() => setIsPlaying(!isPlaying)}
            style={{ padding: '8px 14px', fontSize: '0.8rem', flex: 1, gap: '6px', justifyContent: 'center' }}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? 'Pause Cycle' : 'Play Cycle'}</span>
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={() => {
              setScrollPercent(0);
              setIsPlaying(false);
            }}
            style={{ padding: '8px 14px', fontSize: '0.8rem', gap: '6px', justifyContent: 'center' }}
            title="Reset simulation"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>

        <div className="lab-divider"></div>

        {/* Sub-system Status reports */}
        <div className="sensor-readout-grid">
          <div className="sensor-card">
            <span className="sensor-label">BEAN TEMP</span>
            <span className="sensor-status active">NOMINAL</span>
          </div>
          <div className="sensor-card">
            <span className="sensor-label">SOLUBLES TDS</span>
            <span className="sensor-status active">OPTIMAL</span>
          </div>
          <div className="sensor-card">
            <span className="sensor-label">AROMA DRIFT</span>
            <span className="sensor-status active">80 PCS</span>
          </div>
          <div className="sensor-card">
            <span className="sensor-label">SENSORY FLOW</span>
            <span className="sensor-status active highlight-gold">120 FPS</span>
          </div>
        </div>

        <div className="lab-divider"></div>

        {/* System warning indicators */}
        <div className="lab-system-logs">
          <div className="log-line text-muted">
            <span className="log-time">[11:32:50]</span> Sensory Roaster system online.
          </div>
          <div className="log-line text-muted">
            <span className="log-time">[11:32:51]</span> Calibrated 6 organic single-origin beans.
          </div>
          <div className="log-line text-muted">
            <span className="log-time">[11:32:52]</span> Soluble extract index set to 1.38% TDS.
          </div>
        </div>
      </div>
    </div>
  );
}
