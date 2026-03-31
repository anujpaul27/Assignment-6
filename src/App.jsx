
import React from 'react';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import TrustedCard from './component/TrustedCard';
import PricingCards from './component/PricingCards';

const App = () => {
  return (
    <div >
      <Navbar/>
      <Hero/>
      <TrustedCard/>
      <PricingCards/>
    </div>
  );
};

export default App;