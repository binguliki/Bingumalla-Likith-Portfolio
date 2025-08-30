import { useEffect, useState } from 'react';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-hero-bg overflow-hidden px-4">
      {/* Main Content - Bold LIKITH */}
      <div className="relative z-20 text-center fade-in">
        {/* Main Title - LIKITH */}
        <div className="mb-8 md:mb-8">
          <h1 
            className="text-white font-black tracking-wider uppercase leading-none"
            style={{
              fontSize: 'clamp(3rem, 15vw, 12rem)',
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          >
            LIKITH BINGUMALLA
          </h1>
        </div>

        {/* Tagline */}
        <div className="space-y-2 mb-6 md:mb-0">
          <p className="text-white/80 text-base md:text-lg lg:text-xl font-light tracking-[0.2em] md:tracking-[0.3em] uppercase px-2">
            Student • Developer • Engineer
          </p>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="w-px h-12 md:h-16 bg-white/30 relative">
          <div 
            className="w-px h-3 md:h-4 bg-white absolute top-0 animate-pulse"
            style={{ animationDuration: '2s' }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;