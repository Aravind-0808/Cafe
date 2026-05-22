import React, { useState } from 'react';
import { CheckCircle, Table, Check, Printer } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const SEATS = [
  { id: 't1', name: 'Bar Seat A', type: 'Bar Counter', occupied: false },
  { id: 't2', name: 'Bar Seat B', type: 'Bar Counter', occupied: true },
  { id: 't3', name: 'Cozy Nook A', type: 'Corner Booth', occupied: false },
  { id: 't4', name: 'Cozy Nook B', type: 'Corner Booth', occupied: false },
  { id: 't5', name: 'Window table A', type: 'Street View', occupied: true },
  { id: 't6', name: 'Window table B', type: 'Street View', occupied: false },
  { id: 't7', name: 'Terrace Lounge A', type: 'Alfresco', occupied: false },
  { id: 't8', name: 'Terrace Lounge B', type: 'Alfresco', occupied: false },
  { id: 't9', name: 'Roaster Table', type: 'VIP Roastery View', occupied: true }
];

export default function Reservation() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('14:00');
  const [guests, setGuests] = useState('2');
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleSeatClick = (seat) => {
    if (seat.occupied) return;
    setSelectedSeat(selectedSeat?.id === seat.id ? null : seat);
  };

  const handleBook = (e) => {
    e.preventDefault();
    if (!name || !date || !time) {
      alert('Please fill out all required fields.');
      return;
    }
    if (!selectedSeat) {
      alert('Please select an available seating zone from the interactive map.');
      return;
    }

    const bookingRef = `AR-${Math.floor(100000 + Math.random() * 900000)}`;
    const details = {
      name,
      date,
      time,
      guests,
      seat: selectedSeat.name,
      seatType: selectedSeat.type,
      ref: bookingRef
    };

    setConfirmedBooking(details);
    setShowToast(true);
    
    // Auto reset form inputs but keep confirmedBooking visible
    setName('');
    setDate('');
    setTime('14:00');
    setGuests('2');
    setSelectedSeat(null);

    // Auto dismiss toast after 6s
    setTimeout(() => {
      setShowToast(false);
    }, 6000);
  };

  return (
    <section id="reservation" className="reservation-section">
      <div className="container">
        
        <div className="section-header">
          <ScrollReveal animation="fade-up">
            <span className="section-subtitle">Reservations</span>
            <h2 className="section-title">Secure a Cozy Corner</h2>
          </ScrollReveal>
        </div>

        <div className="reservation-layout">
          
          {/* Left Side: Booking Form OR Digital Ticket */}
          <ScrollReveal animation="slide-right">
            <div className="reservation-form-side">
              {confirmedBooking ? (
                <div className="digital-ticket-card glass-panel" id="digital-reservation-ticket">
                  <div className="ticket-header">
                    <span className="ticket-badge">VIP ROASTERY PASS</span>
                    <span className="ticket-code">{confirmedBooking.ref}</span>
                  </div>
                  
                  <h3 className="ticket-title">Booking Confirmed</h3>
                  <p className="ticket-desc">Show this digital credential to the Aroma curator upon arrival.</p>
                  
                  <div className="ticket-divider"></div>
                  
                  <div className="ticket-grid">
                    <div className="ticket-field">
                      <span className="ticket-label">GUEST</span>
                      <span className="ticket-value">{confirmedBooking.name}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="ticket-label">SEAT ZONE</span>
                      <span className="ticket-value">{confirmedBooking.seat}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="ticket-label">CATEGORY</span>
                      <span className="ticket-value">{confirmedBooking.seatType}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="ticket-label">GUESTS SIZE</span>
                      <span className="ticket-value">{confirmedBooking.guests} {parseInt(confirmedBooking.guests) === 1 ? 'Person' : 'People'}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="ticket-label">DATE</span>
                      <span className="ticket-value">{confirmedBooking.date}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="ticket-label">TIME SLOT</span>
                      <span className="ticket-value">{confirmedBooking.time}</span>
                    </div>
                  </div>
                  
                  <div className="ticket-divider"></div>
                  
                  <div className="ticket-verification">
                    <div className="ticket-qr-frame">
                      <svg width="80" height="80" viewBox="0 0 80 80" className="ticket-qr-svg">
                        <path d="M0,0 h24 v6 h-18 v18 h-6 Z M56,0 h24 v24 h-6 v-18 h-18 Z M0,56 h6 v18 h18 v6 h-24 Z M80,56 v24 h-24 v-6 h18 v-18 Z" fill="var(--accent)" />
                        <path d="M12,12 h12 v12 h-12 Z M48,12 h12 v12 h-12 Z M12,48 h12 v12 h-12 Z M48,48 h12 v12 h-12 Z" fill="var(--text-primary)" />
                        <circle cx="40" cy="40" r="5" fill="var(--accent)" />
                        <rect x="28" y="28" width="6" height="6" fill="var(--text-secondary)" />
                        <rect x="46" y="28" width="6" height="6" fill="var(--accent)" />
                        <rect x="28" y="46" width="6" height="6" fill="var(--accent)" />
                      </svg>
                    </div>
                    <div className="ticket-terms">
                      <p>Certified Space Reservation</p>
                      <p className="terms-sub">Pass valid for selected date slot. 15-minute grace period applies.</p>
                    </div>
                  </div>
                  
                  <div className="ticket-actions no-print">
                    <button className="btn btn-secondary" onClick={() => window.print()} style={{ flex: 1, padding: '10px 14px', fontSize: '0.85rem' }}>
                      <Printer size={16} />
                      <span>Print Pass</span>
                    </button>
                    <button className="btn btn-primary" onClick={() => setConfirmedBooking(null)} style={{ flex: 1, padding: '10px 14px', fontSize: '0.85rem' }}>
                      <span>Book Another</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>Book a Session</h3>
                  <p>
                    Fill out your desired reservation parameters and pick a seating arrangement directly from our live interactive roastery deck.
                  </p>

                  <form className="booking-form" onSubmit={handleBook}>
                    
                    {/* Name */}
                    <div className="form-group">
                      <label htmlFor="name-input">Full Name</label>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type="text" 
                          id="name-input"
                          className="form-input" 
                          placeholder="Enter your name" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required 
                          style={{ width: '100%' }}
                        />
                      </div>
                    </div>

                    <div className="form-row-2">
                      {/* Date */}
                      <div className="form-group">
                        <label htmlFor="date-input">Date</label>
                        <input 
                          type="date" 
                          id="date-input"
                          className="form-input" 
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          required 
                        />
                      </div>

                      {/* Time */}
                      <div className="form-group">
                        <label htmlFor="time-select">Time Slot</label>
                        <select 
                          id="time-select"
                          className="form-input"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                        >
                          <option value="08:00">08:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="16:00">04:00 PM</option>
                          <option value="18:00">06:00 PM</option>
                          <option value="20:00">08:00 PM</option>
                        </select>
                      </div>
                    </div>

                    {/* Guest Counts */}
                    <div className="form-group">
                      <label htmlFor="guest-select">Guests Size</label>
                      <select 
                        id="guest-select"
                        className="form-input"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                      >
                        <option value="1">1 Person (Solo Brew)</option>
                        <option value="2">2 People (Cozy Chat)</option>
                        <option value="4">4 People (Coffee Guild)</option>
                        <option value="6">6+ People (Roastery Gathering)</option>
                      </select>
                    </div>

                    {/* Selected Seating Zone Visual Tracker */}
                    <div 
                      style={{ 
                      padding: '12px 18px', 
                      borderRadius: '10px', 
                      background: selectedSeat ? 'rgba(var(--accent-rgb), 0.1)' : 'var(--bg-secondary)',
                      border: '1px solid',
                      borderColor: selectedSeat ? 'var(--accent)' : 'var(--border-color)',
                      fontSize: '0.85rem',
                      color: selectedSeat ? 'var(--accent)' : 'var(--text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.3s ease'
                      }}
                    >
                      <Table size={16} />
                      <span>
                        {selectedSeat 
                        ? `Selected Seating: ${selectedSeat.name} (${selectedSeat.type})` 
                        : 'Please select an available seating zone on the right deck.'}
                      </span>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', justifyContent: 'center' }}>
                      <Check size={18} />
                      <span>Confirm Reservation</span>
                    </button>

                  </form>
                </>
              )}
            </div>
          </ScrollReveal>

          {/* Right Side: Interactive Deck Seating Map */}
          <ScrollReveal animation="slide-left" delay={200}>
            <div className="reservation-map-side">
              <div className="map-header">
                <h3>Roastery Floor Layout</h3>
                <p>Select your preferred seating area below.</p>
              </div>

              {/* Grid Seating Layout */}
              <div className="seating-layout">
                {SEATS.map(seat => (
                  <div 
                    key={seat.id} 
                    className={`seat-box ${seat.occupied ? 'occupied' : ''} ${selectedSeat?.id === seat.id ? 'selected' : ''}`}
                    onClick={() => handleSeatClick(seat)}
                  >
                    <Table className="seat-icon" />
                    <span className="seat-name">{seat.name}</span>
                    <span className="seat-status-desc">{seat.type}</span>
                  </div>
                ))}
              </div>

              {/* Seating Map Legend */}
              <div className="map-legend">
                <div className="legend-item">
                  <div className="legend-color available"></div>
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color selected"></div>
                  <span>Selected</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color occupied"></div>
                  <span>Occupied</span>
                </div>
              </div>

            </div>
          </ScrollReveal>

        </div>

      </div>

      {/* Dynamic Success Confirmation Toast Notification */}
      {showToast && confirmedBooking && (
        <div className="booking-toast">
          <CheckCircle className="toast-success-icon" size={32} />
          <div className="toast-content">
            <h4>Booking Confirmed!</h4>
            <p>
              Hi {confirmedBooking.name}, your seat at <strong>{confirmedBooking.seat}</strong> is locked for <strong>{confirmedBooking.date}</strong> at <strong>{confirmedBooking.time}</strong>. Ref: <strong>{confirmedBooking.ref}</strong>.
            </p>
          </div>
          <button 
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--text-muted)', 
              cursor: 'pointer',
              marginLeft: '8px',
              fontWeight: 'bold'
            }}
            onClick={() => setShowToast(false)}
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}
