
import React from 'react';
import Navbar from './component/Navbar';
import Hero from './component/Hero';
import TrustedCard from './component/TrustedCard';
import PricingCards from './component/PricingCards';
import GetStart from './component/GetStart';
import Pricing from './component/Pricing';
import Footer from './component/Footer';


const App = () => {
  return (
    <div >
      <Navbar/>
      <Hero/>
      <TrustedCard/>
      <PricingCards/>
      <GetStart/>
      <Pricing/>
      <Footer/>
    </div>
  );
};

export default App;