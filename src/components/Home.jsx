import React from 'react';
import Hero from './Hero';
import Stories from './Stories';
import Simulator from './Simulator';
import Menu from './Menu';
import Reservation from './Reservation';

export default function Home() {
  return (
    <>
      <Hero />
      <Stories />
      <Simulator />
      <Menu />
      <Reservation />
    </>
  );
}
