const Footer = () => {
  return (
    <footer className="bg-footer-bg py-16 md:py-20 border-t border-white/10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center space-y-8">
          {/* Social Links - All in one line */}
          <div className="flex justify-center space-x-6 md:space-x-8">
            <a 
              href="mailto:blikith86@gmail.com"
              className="text-white/70 hover:text-white text-sm uppercase transition-colors duration-500 relative group"
            >
              GMAIL
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="https://linkedin.com/in/bingumalla-likith" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white text-sm uppercase transition-colors duration-500 relative group"
            >
              LinkedIn
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="https://github.com/binguliki" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white text-sm uppercase transition-colors duration-500 relative group"
            >
              GitHub
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="https://leetcode.com/blikith86" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white text-sm uppercase transition-colors duration-500 relative group"
            >
              LeetCode
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
          
          {/* Copyright - On next line */}
          <p className="text-white/40 text-sm text-center">© 2025 Likith Bingumalla. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;