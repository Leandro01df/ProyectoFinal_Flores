
import React from 'react';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

export default function NavBar(){
  return (
    <nav className="nav">
      <div>
        <Link to="/" className="link"><strong>Pro Electronic</strong></Link>
      </div>
      <div style={{display:'flex', gap:'1rem', alignItems:'center'}}>
        <Link to="/" className="link">Catálogo</Link>
        <Link to="/category/digitales" className="link">Productos Digitales</Link>
        <Link to="/category/electronicos" className="link">Productos Electronicos</Link>
        <CartWidget />
      </div>
    </nav>
  );
}
