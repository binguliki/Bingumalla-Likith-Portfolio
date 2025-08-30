const Footer = () => {
  return (
    <footer className="bg-footer-bg py-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start">
          {/* Left Side - Contact Info */}
          <div className="mb-8 md:mb-0">
            <p className="text-white/70 text-lg mb-2">blikith86@gmail.com</p>
            <p className="text-white/40 text-sm">© 2025 Likith Bingumalla. All Rights Reserved.</p>
          </div>
          
          {/* Right Side - Social Links */}
          <div className="flex space-x-8">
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
              href="https://leetcode.com/likith-bingumalla" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white text-sm uppercase transition-colors duration-500 relative group"
            >
              LeetCode
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;