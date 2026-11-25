import React, { useRef } from 'react';
import Navbar from './components/layout/Navbar';
import StateControls from './components/layout/StateControls';
import HeroUI from './components/sections/HeroUI';
import MorphUI from './components/sections/MorphUI';
import ServicesUI from './components/sections/ServicesUI';
import ProductsUI from './components/sections/ProductsUI';
import CareersUI from './components/sections/CareersUI';
import ContactUI from './components/sections/ContactUI';
import { useBlueprintScroll } from './motion/useBlueprintScroll';
import './styles/reference-design.css';
import './styles/mobile.css';
import './styles/blueprint-flow.css';

export default function App() {
  const main = useRef(null);
  useBlueprintScroll(main);

  return (
    <div className="site-shell">
      <Navbar />

      <main className="site-main" ref={main}>
        <HeroUI />
        <ServicesUI />
        <ProductsUI />
        <MorphUI />
        <CareersUI />
        <ContactUI />
      </main>

      <StateControls />
    </div>
  );
}
