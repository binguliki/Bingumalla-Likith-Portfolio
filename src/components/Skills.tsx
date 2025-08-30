import { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"]
    },
    {
      category: "Backend", 
      skills: ["Node.js", "Python", "PostgreSQL", "MongoDB"]
    },
    {
      category: "Tools",
      skills: ["Git", "Docker", "AWS", "Figma"]
    },
    {
      category: "Learning",
      skills: ["Machine Learning", "Web3", "Mobile Dev", "DevOps"]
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
      className="min-h-screen bg-skills-bg flex items-center justify-center py-20"
    >
      <div className={`max-w-6xl mx-auto px-8 ${isVisible ? 'slide-up' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-wider uppercase">
            Skills
          </h2>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.category}
              className="space-y-6"
              style={{ 
                animationDelay: `${categoryIndex * 0.2}s` 
              }}
            >
              {/* Category Header */}
              <div className="border-b border-white/20 pb-4">
                <h3 className="text-white text-xl font-bold tracking-widest uppercase">
                  {category.category}
                </h3>
              </div>
              
              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skill}
                    className="group cursor-default"
                    style={{ 
                      animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` 
                    }}
                  >
                    <div className="text-white/80 font-light text-lg group-hover:text-white transition-colors duration-300 group-hover:tracking-wider">
                      {skill}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="text-center mt-20">
          <p className="text-white/60 text-lg font-light tracking-wide max-w-2xl mx-auto">
            Always learning. Always building. Always pushing boundaries.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;