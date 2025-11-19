import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import Menu from './Menu'; // Mobile Menu Component

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // PASTE IMAGE URL HERE (Logo)
  const LOGO_URL = "https://guojtaxvmaxpaqpixzhh.supabase.co/storage/v1/object/public/Website_assets/Qualiin_Branding_Assets/Website_Assets/Qualiin-Logo.svg";

  return (
    <>
      <header className="bg-brand-primary px-6 py-4 lg:px-16 flex justify-between items-center text-white relative z-50">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={LOGO_URL} alt="Qualin Logo" className="h-8 object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-brand-accent transition">About Us</Link>
          <Link to="/services" className="hover:text-brand-accent transition">Services</Link>
          <Link to="/resources" className="hover:text-brand-accent transition">Resources</Link>
          <Link to="/careers" className="hover:text-brand-accent transition">Careers</Link>
        </nav>

        {/* CTA Button */}
        <button className="hidden md:block bg-brand-accent text-brand-primary px-6 py-2 rounded-md font-semibold hover:bg-white transition">
          Contact Us
        </button>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </header>

      {/* Mobile Menu Component */}
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Header;