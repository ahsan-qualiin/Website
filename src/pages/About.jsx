import React from 'react';
import { ArrowRight } from 'lucide-react';

const About = () => {
  // PASTE IMAGE URL HERE (The 3D Wires/Device graphic from Image 2)
  const DECORATIVE_IMG = "https://placehold.co/600x400/png?text=Wires+3D";

  return (
    <div className="bg-brand-primary min-h-screen relative overflow-hidden">
      
      {/* Decorative Diagonal Background (CSS-based approximation) */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-b from-brand-light to-brand-primary opacity-50 transform -skew-x-12 translate-x-20 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-16 py-20 relative z-10 flex flex-col lg:flex-row h-full">
        
        {/* Left Side: Navigation List */}
        <div className="lg:w-1/3 flex flex-col justify-center space-y-8 text-white">
          <NavItem text="Our story" />
          <NavItem text="Our values" />
          <NavItem text="Our mission" />
          <NavItem text="Our team" />
          
          <div className="mt-12">
             <button className="bg-brand-accent text-brand-primary px-8 py-3 rounded-md font-bold text-lg hover:bg-white transition shadow-lg">
              Schedule a call
            </button>
          </div>
        </div>

        {/* Right Side: Image from Design */}
        <div className="lg:w-2/3 mt-12 lg:mt-0 flex items-end justify-end">
           <img 
             src={DECORATIVE_IMG} 
             alt="Abstract Medical Design" 
             className="max-w-full h-auto drop-shadow-2xl" 
           />
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ text }) => (
  <div className="flex items-center gap-4 group cursor-pointer">
    <ArrowRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
    <span className="text-xl font-light hover:font-bold transition-all">{text}</span>
  </div>
);

export default About;