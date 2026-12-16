import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.css';

import Header from './components/Header/Header';
import Example from './components/Example/Example';
import CitiesProvinces from './components/CitiesProvinces/CitiesProvinces';

import { HashRouter, Routes, Route, Link } from "react-router";


function P5() {
  return (
    <HashRouter>
      <Header />

      <nav className="toolbar">
        <Link to="/example">Example</Link>
        <Link to="/cities-provinces">Хот, аймаг</Link>
      </nav>

      <Routes>
        <Route path="/example" element={<Example />} />
        <Route path="/cities-provinces" element={<CitiesProvinces />} />
      </Routes>
    </HashRouter>
  );
}

export default P5;

const root = createRoot(document.getElementById('reactapp'));
root.render(
  <StrictMode>
    <Header />
    <P5 />
  </StrictMode>
);
