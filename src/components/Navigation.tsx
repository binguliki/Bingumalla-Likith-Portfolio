import { useEffect, useState } from 'react';

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'experience', 'projects'];
      const scrollY = window.scrollY;
      
      // Check if About section is fully visible
      const aboutElement = document.getElementById('about');
      if (aboutElement) {
        const aboutRect = aboutElement.getBoundingClientRect();
        // Show navigation only when About section is fully in view (top of About section is at or above viewport top)
        if (aboutRect.top <= 0) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }
      
      // Set active section
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed z-50 transition-all duration-500 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
    } top-8 left-1/2 transform -translate-x-1/2 md:left-auto md:right-8 md:transform-none`}>
      <div className="bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
        <ul className="flex space-x-4 md:space-x-6">
          <li>
            <button 
              onClick={() => scrollToSection('about')}
              className={`nav-item text-sm md:text-base ${activeSection === 'about' ? 'nav-item-active' : ''}`}
            >
              About
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('skills')}
              className={`nav-item text-sm md:text-base ${activeSection === 'skills' ? 'nav-item-active' : ''}`}
            >
              Skills
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('experience')}
              className={`nav-item text-sm md:text-base ${activeSection === 'experience' ? 'nav-item-active' : ''}`}
            >
              Experience
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('projects')}
              className={`nav-item text-sm md:text-base ${activeSection === 'projects' ? 'nav-item-active' : ''}`}
            >
              Projects
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;