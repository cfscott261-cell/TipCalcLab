import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TipCalculator from "./components/TipCalculator";

const App = () => {
  return (
    <div>
      <TipCalculator restaurantName="🍴 Korey's Kitchen 🍴" />
    </div>
  );
};

export default App;



