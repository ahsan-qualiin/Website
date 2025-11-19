import React from 'react';
import { Link } from 'react-router-dom';

const Menu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-brand-primary p-4 flex flex-col gap-4 border-t border-purple-800 text-white absolute w-full z-40">
      <Link to="/" onClick={onClose} className="block py-2 hover:text-brand-accent">About Us</Link>
      <Link to="/services" onClick={onClose} className="block py-2 hover:text-brand-accent">Services</Link>
      <Link to="/resources" onClick={onClose} className="block py-2 hover:text-brand-accent">Resources</Link>
      <Link to="/careers" onClick={onClose} className="block py-2 hover:text-brand-accent">Careers</Link>
      <button className="bg-brand-accent text-brand-primary w-full py-2 rounded font-bold mt-2">
        Contact Us
      </button>
    </div>
  );
};

export default Menu;
