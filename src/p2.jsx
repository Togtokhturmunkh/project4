import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.css';
import Header from './components/Header/Header';

import CitiesProvinces from './components/CitiesProvinces/CitiesProvinces';

const root = createRoot(document.getElementById('reactapp'));
root.render(
  <StrictMode>
    <Header />
    <CitiesProvinces />
  </StrictMode>
);
