import { useEffect, useRef, useState } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="min-h-screen bg-about-bg flex items-center justify-center py-20"
    >
      <div className={`max-w-4xl mx-auto px-8 ${isVisible ? 'fade-in' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-wider uppercase">
            About
          </h2>
        </div>
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Column - Statement */}
          <div className="space-y-8">
            <p className="text-white text-lg md:text-xl leading-relaxed font-light">
              Crafting digital experiences through code. 
            </p>
            <p className="text-white text-lg md:text-xl leading-relaxed font-light">
              Building tomorrow's solutions today.
            </p>
            <p className="text-white text-lg md:text-xl leading-relaxed font-light">
              Where creativity meets technology.
            </p>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-white text-sm uppercase tracking-widest font-bold mb-2">Focus</h3>
              <p className="text-white/80 font-light">Full-stack development, UI/UX design, and emerging technologies</p>
            </div>
            
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-white text-sm uppercase tracking-widest font-bold mb-2">Approach</h3>
              <p className="text-white/80 font-light">Clean code, modern design, and user-centered thinking</p>
            </div>
            
            <div className="border-l-4 border-white pl-6">
              <h3 className="text-white text-sm uppercase tracking-widest font-bold mb-2">Goal</h3>
              <p className="text-white/80 font-light">Creating meaningful digital experiences that matter</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;