import React, { useState } from 'react';
// import { supabase } from '../lib/supabaseClient'; // Import when ready

const Home = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  // PASTE IMAGE URL HERE (The 3D Machine Illustration)
  const HERO_IMG = "https://guojtaxvmaxpaqpixzhh.supabase.co/storage/v1/object/public/Website_assets/Qualiin_Branding_Assets/Website_Assets/Hero%20image.webp";

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-brand-primary px-6 pt-12 pb-20 lg:px-16 lg:pt-20 lg:pb-32 flex flex-col lg:flex-row items-center justify-between text-white">
        <div className="lg:w-1/2 z-10">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            GUIDED BY QUALITY<br />
            <span className="opacity-90">DRIVEN BY INNOVATION</span>
          </h1>
          <p className="text-lg text-purple-100 mb-8 max-w-md leading-relaxed">
            Helping companies to focus on innovation and quality,
            By helping them navigate on A to Z regulations
          </p>
          <button className="bg-brand-accent text-brand-primary px-8 py-3 rounded-md font-bold text-lg hover:bg-white transition shadow-lg">
            Schedule a call
          </button>
        </div>

        <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center lg:justify-end relative">
          {/* Loading spinner */}
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-purple-200 border-t-brand-accent rounded-full animate-spin"></div>
            </div>
          )}
          <img
            src={HERO_IMG}
            alt="Device Illustration"
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full max-w-lg object-contain drop-shadow-2xl transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      </section>

      {/* COMING SOON SECTION */}
      <section className="bg-white py-32 flex justify-center items-center min-h-[400px]">
        <h2 className="text-4xl lg:text-5xl font-bold text-brand-primary">
          Coming soon...
        </h2>
      </section>
    </>
  );
};

export default Home;