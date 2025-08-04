import React from 'react';
import Paslauga from './Paslauga';
import './Paslaugos.css';

const Paslaugos = () => {
  return (
    <div className="paslaugos-wrapper">
      <h2>Mūsų paslaugos</h2>
      <div className="paslaugos-list">
        <Paslauga
          pavadinimas="Web dizainas"
          aprasymas="Kuriame interneto svetaines."
        />
        <Paslauga
          pavadinimas="SEO optimizavimas"
          aprasymas="Padedame jūsų svetainę reklamuoti Google."
        />
        <Paslauga
          pavadinimas="Programavimas"
          aprasymas="Frontend ir backend kūrimas."
        />
      </div>
    </div>
  );
};

export default Paslaugos;