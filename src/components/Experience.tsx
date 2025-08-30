import { useEffect, useRef, useState } from 'react';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const experiences = [
    {
      company: 'Intel Unnati Program',
      role: 'Project Intern - IntelliLearn: AI-powered Classroom Assistant',
      duration: 'May 2025 - June 2025',
      location: 'Remote',
      description: 'Addressed lack of personalization in traditional learning environments causing student disengagement and ineffective study methods.',
      achievements: [
        'Developed IntelliLearn using multimodal LLMs, OpenVINO-optimized inference, tool calling with LangChain, and AWS deployment',
        'Enabled personalized explanations, note generation, assessments, and improved engagement via multimodal input support'
      ],
      technologies: ['Python', 'LangChain', 'OpenVINO', 'AWS', 'LLMs', 'Multimodal AI']
    }
  ];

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
      id="experience" 
      ref={sectionRef}
      className="min-h-screen bg-experience-bg flex items-center justify-center py-12 md:py-20 px-4 md:px-8"
    >
      <div className={`max-w-6xl mx-auto ${isVisible ? 'fade-in' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white tracking-wider uppercase">
            Experience
          </h2>
        </div>
        
        {/* Experience List */}
        <div className="space-y-12 md:space-y-16">
          {experiences.map((experience, index) => (
            <div 
              key={experience.company}
              className="group border-b border-white/10 pb-12 md:pb-16 last:border-b-0 last:pb-0"
              style={{ 
                animationDelay: `${index * 0.2}s` 
              }}
            >
              {/* Company Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline space-y-2 sm:space-y-0 sm:space-x-6 mb-4 md:mb-0">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white group-hover:tracking-wider transition-all duration-500">
                    {experience.company}
                  </h3>
                  <span className="text-white/40 text-sm font-light tracking-widest">
                    {experience.duration}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className="text-white/60 text-sm font-light tracking-widest">
                    {experience.location}
                  </span>
                </div>
              </div>

              {/* Role */}
              <div className="mb-4 md:mb-6">
                <h4 className="text-white/90 text-lg md:text-xl font-semibold tracking-wide">
                  {experience.role}
                </h4>
              </div>

              {/* Description */}
              <div className="mb-4 md:mb-6">
                <p className="text-white/80 text-base md:text-lg font-light leading-relaxed">
                  {experience.description}
                </p>
              </div>

              {/* Achievements */}
              <div className="mb-4 md:mb-6">
                <h5 className="text-white/70 text-sm uppercase tracking-widest mb-3">Key Achievements</h5>
                <ul className="space-y-2">
                  {experience.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-white/80 font-light text-sm md:text-base flex items-start">
                      <span className="text-white/50 mr-2">•</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <h5 className="text-white/60 text-sm uppercase tracking-widest">Technologies Used</h5>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {experience.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="text-white/70 text-sm font-light hover:text-white transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
