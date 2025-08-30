import { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories = [
    {
      category: "Programming",
      skills: ["Python", "C++", "JavaScript", "Java", "SQL"]
    },
    {
      category: "AI/ML", 
      skills: ["TensorFlow", "LangChain", "OpenCV", "Scikit-learn"]
    },
    {
      category: "Web Development",
      skills: ["React", "Flask", "FastAPI", "TailwindCSS"]
    },
    {
      category: "Dev Tools",
      skills: ["Git", "Docker", "AWS", "PostgreSQL"]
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
      id="skills" 
      ref={sectionRef}
      className="min-h-screen bg-skills-bg flex items-center justify-center py-12 md:py-20 px-4 md:px-8"
    >
      <div className={`max-w-6xl mx-auto ${isVisible ? 'slide-up' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white tracking-wider uppercase">
            Skills
          </h2>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.category}
              className="space-y-4 md:space-y-6"
              style={{ 
                animationDelay: `${categoryIndex * 0.2}s` 
              }}
            >
              {/* Category Header */}
              <div className="border-b border-white/20 pb-3 md:pb-4">
                <h3 className="text-white text-lg md:text-xl font-bold tracking-widest uppercase">
                  {category.category}
                </h3>
              </div>
              
              {/* Skills List */}
              <div className="space-y-2 md:space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skill}
                    className="group cursor-default"
                    style={{ 
                      animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` 
                    }}
                  >
                    <div className="text-white/80 font-light text-base md:text-lg group-hover:text-white transition-colors duration-300 group-hover:tracking-wider">
                      {skill}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;