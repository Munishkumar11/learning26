import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeaderComponent from "./components/HeaderComponent";
import { MapDemo1 } from './components/MapDemo1';

import { FooterComponent } from "./components/FooterComponent";
import { MapDemo2 } from './components/MapDemo2';
import { MapDemo3 } from './components/MapDemo3';
import { MapDemo4 } from './components/Map.Demo4';
import { MapDemo5 } from './components/MapDemo5';

  function App() {
    return (
      <div>


    <MapDemo1></MapDemo1>
    <MapDemo2></MapDemo2>
    <MapDemo3></MapDemo3>
    <MapDemo4></MapDemo4>
    <MapDemo5></MapDemo5>
</div>



    )
  }

export default App;
