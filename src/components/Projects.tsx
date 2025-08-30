import { useEffect, useRef, useState } from 'react';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const projects = [
    {
      title: 'IntelliLearn: AI-powered Classroom Assistant',
      year: '2025',
      description: 'Developed using multimodal LLMs, OpenVINO-optimized inference, and LangChain tool calling. Deployed on AWS with personalized explanations, note generation, and assessments.',
      technologies: ['Python', 'LangChain', 'OpenVINO', 'AWS', 'LLMs'],
      status: 'Completed',
      role: 'Intel Unnati Program Intern',
      link: 'https://github.com/binguliki/IntelliLearn'
    },
    {
      title: 'LSTM Neural Network from Scratch',
      year: '2024',
      description: 'Implemented LSTM architecture from ground up in C++, achieving 85% accuracy on US baby names dataset. Optimized memory management and visualized hidden state dynamics.',
      technologies: ['C++', 'Matplotlib', 'CMake', 'Neural Networks'],
      status: 'Completed',
      role: 'Academic Project',
      link: 'https://github.com/binguliki/LSTM-Scratch-Implementation'
    },
    {
      title: 'Museum Chatbot - Smart India Hackathon',
      year: '2024',
      description: 'Built intelligent museum chatbot using LangChain with RAG for real-time knowledge responses, reducing ticketing workflow time by 40%. Integrated RazorPay and deployed on AWS.',
      technologies: ['LangChain', 'Python', 'RAG', 'AWS', 'RazorPay'],
      status: 'Completed',
      role: 'Hackathon Project',
      link: 'https://github.com/binguliki/SIH24-Museum-Chatbot'
    },
    {
      title: 'Face Recognition System',
      year: '2024',
      description: 'Developed end-to-end face recognition system achieving 90% accuracy with optimized FaceNet architecture. Built REST API using Flask and implemented real-time recognition.',
      technologies: ['OpenCV', 'Python', 'Flask', 'TensorFlow', 'FaceNet'],
      status: 'Completed',
      role: 'Academic Project',
      link: 'https://github.com/binguliki/Face-Recognition'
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

  const handleLetsTalk = () => {
    window.open('https://www.linkedin.com/in/bingumalla-likith', '_blank');
  };

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="min-h-screen bg-projects-bg flex items-center justify-center py-12 md:py-20 px-4 md:px-8"
    >
      <div className={`max-w-6xl mx-auto ${isVisible ? 'zoom-in' : 'opacity-0'}`}>
        {/* Bold Section Title */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white tracking-wider uppercase">
            Projects
          </h2>
        </div>
        
        {/* Projects List */}
        <div className="space-y-12 md:space-y-16">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group border-b border-white/10 pb-12 md:pb-16 last:border-b-0 last:pb-0"
              style={{ 
                animationDelay: `${index * 0.2}s` 
              }}
            >
              {/* Project Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline space-y-2 sm:space-y-0 sm:space-x-6 mb-4 md:mb-0">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white group-hover:tracking-wider transition-all duration-500">
                    {project.title}
                  </h3>
                  <span className="text-white/40 text-sm font-light tracking-widest">
                    {project.year}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 text-xs font-medium tracking-widest uppercase ${
                    project.status === 'Completed' 
                      ? 'text-white bg-white/10 border border-white/20' 
                      : project.status === 'Development'
                      ? 'text-white bg-white/5 border border-white/10'
                      : 'text-white/60 bg-white/5 border border-white/5'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Project Role */}
              <div className="mb-4">
                <span className="text-white/60 text-sm font-medium tracking-widest uppercase">
                  {project.role}
                </span>
              </div>

              {/* Project Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {/* Description */}
                <div className="md:col-span-2">
                  <p className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-4 md:mb-6">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="space-y-2">
                    <h4 className="text-white/60 text-sm uppercase tracking-widest">Technologies</h4>
                    <div className="flex flex-wrap gap-2 md:gap-3">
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
                <div className="flex items-end justify-start md:justify-end space-y-4 flex-col">
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-white text-sm uppercase tracking-widest font-light border-b border-transparent hover:border-white/30 transition-all duration-500"
                  >
                    View Project →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 md:mt-20 pt-12 md:pt-16 border-t border-white/10">
          <p className="text-white/60 text-base md:text-lg font-light mb-6 md:mb-8 tracking-wide px-4">
            Have a project in mind?
          </p>
          <button 
            onClick={handleLetsTalk}
            className="text-white text-lg md:text-xl font-light tracking-widest uppercase hover:tracking-[0.5em] transition-all duration-700 border-b border-white/30 hover:border-white pb-2"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;