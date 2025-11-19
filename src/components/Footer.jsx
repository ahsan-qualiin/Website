import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  // PASTE IMAGE URL HERE (Logo)
  const LOGO_URL = "https://guojtaxvmaxpaqpixzhh.supabase.co/storage/v1/object/public/Website_assets/Qualiin_Branding_Assets/Website_Assets/Qualiin-Logo.svg";

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 px-6 lg:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

        {/* Brand Column */}
        <div>
          <img src={LOGO_URL} alt="Qualin" className="h-8 mb-6" />
          <p className="text-sm text-purple-200 mb-6 max-w-xs">
            Our vision is to provide convenience and help increase your sales business.
          </p>
          <div className="flex gap-4">
            <SocialIcon icon={<Facebook size={16} />} />
            <SocialIcon icon={<Twitter size={16} />} />
            <SocialIcon icon={<Instagram size={16} />} />
          </div>
        </div>

        {/* Links Columns */}
        <FooterColumn title="About" links={["About Us", "Our team", "Careers", "Contact us"]} />
        <FooterColumn title="Resources" links={["Whitepapers", "Blog", "News & Events", "Industries"]} />
        <FooterColumn title="Services" links={["Regulatory submissions", "ISO Implementation", "CE Marking"]} />
      </div>

      <div className="border-t border-purple-800 pt-8 flex flex-col md:flex-row justify-between text-xs text-purple-300">
        <p>©2025 Company Name. All rights reserved</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy & Policy</a>
          <a href="#" className="hover:text-white">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

// Helper Components for cleaner code
const SocialIcon = ({ icon }) => (
  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-brand-primary hover:scale-110 transition cursor-pointer">
    {icon}
  </div>
);

const FooterColumn = ({ title, links }) => (
  <div>
    <h3 className="text-lg font-semibold mb-4">{title}</h3>
    <ul className="space-y-3 text-sm text-purple-200">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="hover:text-white hover:underline">{link}</a>
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;