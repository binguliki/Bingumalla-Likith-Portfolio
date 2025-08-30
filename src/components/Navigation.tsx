import { useEffect, useState } from 'react';

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('');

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
      const sections = ['about', 'skills', 'projects'];
      const scrollY = window.scrollY;
      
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
    <nav className="floating-nav rounded-full">
      <ul className="flex space-x-8">
        <li>
          <button 
            onClick={() => scrollToSection('about')}
            className={`nav-item ${activeSection === 'about' ? 'nav-item-active' : ''}`}
          >
            About Me
          </button>
        </li>
        <li>
          <button 
            onClick={() => scrollToSection('skills')}
            className={`nav-item ${activeSection === 'skills' ? 'nav-item-active' : ''}`}
          >
            Skills
          </button>
        </li>
        <li>
          <button 
            onClick={() => scrollToSection('projects')}
            className={`nav-item ${activeSection === 'projects' ? 'nav-item-active' : ''}`}
          >
            Projects
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;