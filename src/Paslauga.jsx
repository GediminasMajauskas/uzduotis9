import React from 'react';
import './Paslauga.css';

const Paslauga = ({ pavadinimas, aprasymas }) => {
  return (
    <div className="paslauga-box">
      <h3>{pavadinimas}</h3>
      <p>{aprasymas}</p>
    </div>
  );
};

export default Paslauga;