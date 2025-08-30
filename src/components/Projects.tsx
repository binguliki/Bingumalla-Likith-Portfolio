import { useEffect, useRef, useState } from 'react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const projects = [
    {
      title: 'E-Commerce Platform',
      year: '2024',
      description: 'Full-stack application with modern UI and seamless user experience.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      status: 'Live',
    },
    {
      title: 'AI Analytics Dashboard',
      year: '2024',
      description: 'Machine learning powered business intelligence platform.',
      technologies: ['Python', 'TensorFlow', 'React'],
      status: 'Development',
    },
    {
      title: 'Mobile Fitness App',
      year: '2024',
      description: 'Cross-platform fitness tracking with social features.',
      technologies: ['React Native', 'Firebase'],
      status: 'Planning',
    },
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
      id="projects" 
      ref={sectionRef}
      className="min-h-screen bg-projects-bg flex items-center justify-center py-20"
    >
      <div className={`max-w-6xl mx-auto px-8 ${isVisible ? 'zoom-in' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-wider uppercase">
            Projects
          </h2>
        </div>
        
        {/* Projects List */}
        <div className="space-y-16">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group border-b border-white/10 pb-16 last:border-b-0 last:pb-0"
              style={{ 
                animationDelay: `${index * 0.2}s` 
              }}
            >
              {/* Project Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-baseline space-x-6 mb-4 md:mb-0">
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:tracking-wider transition-all duration-500">
                    {project.title}
                  </h3>
                  <span className="text-white/40 text-sm font-light tracking-widest">
                    {project.year}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 text-xs font-medium tracking-widest uppercase ${
                    project.status === 'Live' 
                      ? 'text-white bg-white/10 border border-white/20' 
                      : project.status === 'Development'
                      ? 'text-white bg-white/5 border border-white/10'
                      : 'text-white/60 bg-white/5 border border-white/5'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Description */}
                <div className="md:col-span-2">
                  <p className="text-white/80 text-lg font-light leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="space-y-2">
                    <h4 className="text-white/60 text-sm uppercase tracking-widest">Technologies</h4>
                    <div className="flex flex-wrap gap-3">
                      {project.technologies.map((tech) => (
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

                {/* Action */}
                <div className="flex items-end justify-start md:justify-end">
                  <button className="text-white/60 hover:text-white text-sm uppercase tracking-widest font-light border-b border-transparent hover:border-white/30 transition-all duration-500">
                    View Project →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-20 pt-16 border-t border-white/10">
          <p className="text-white/60 text-lg font-light mb-8 tracking-wide">
            Have a project in mind?
          </p>
          <button className="text-white text-xl font-light tracking-widest uppercase hover:tracking-[0.5em] transition-all duration-700 border-b border-white/30 hover:border-white pb-2">
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;