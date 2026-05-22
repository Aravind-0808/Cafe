import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './components/CartContext';
import CartDrawer from './components/CartDrawer';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Story from './components/Story';
import Menu from './components/Menu';
import Simulator from './components/Simulator';
import Reservation from './components/Reservation';
import Checkout from './components/Checkout';
import AdminLab from './components/AdminLab';
import Footer from './components/Footer';
import './App.css';

function AppContent() {
  const location = useLocation();
  const isAdminLab = location.pathname === '/admin-lab';

  return (
    <>
      <Navigation />
      <CartDrawer />
      <div className="main-content-flow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/simulator" element={<Simulator />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin-lab" element={<AdminLab />} />
        </Routes>
      </div>
      {!isAdminLab && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <AppContent />
      </Router>
    </CartProvider>
  );
}




