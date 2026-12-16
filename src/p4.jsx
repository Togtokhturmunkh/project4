import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.css';
import Header from './components/Header/Header';
import Example from './components/Example/Example';
import CitiesProvinces from './components/CitiesProvinces/CitiesProvinces';


function P4() {
  const [showExample, setShowExample] = useState(true);

  return (
    <>
      <Header />

      <button onClick={() => setShowExample(!showExample)}>
        {showExample
          ? 'CitiesProvinces руу шилжих'
          : 'Example руу шилжих'}
      </button>

      {showExample ? <Example /> : <CitiesProvinces />}
    </>
  );
}

export default P4;

const root = createRoot(document.getElementById('reactapp'));
root.render(
  <StrictMode>
    <Header />
    <P4 />
  </StrictMode>
);
