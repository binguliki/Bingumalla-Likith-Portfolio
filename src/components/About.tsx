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
      className="min-h-screen bg-about-bg flex items-center justify-center py-12 md:py-20 px-4 md:px-8"
    >
      <div className={`max-w-4xl mx-auto ${isVisible ? 'fade-in' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white tracking-wider uppercase">
            About
          </h2>
        </div>
        
        {/* Content */}
        <div className="max-w-3xl mx-auto text-center px-4">
          <p className="text-white text-lg md:text-xl lg:text-2xl leading-relaxed font-light">
            I am a student and an engineer who loves to build things, especially building them from scratch. 
            I have a passion for solving real-world problems through code, and coding has become a daily core for me. 
            There's something incredibly satisfying about starting with nothing and creating something meaningful that can make a difference.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;