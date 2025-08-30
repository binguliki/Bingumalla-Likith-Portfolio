const Footer = () => {
  return (
    <footer className="bg-footer-bg py-16 text-center border-t border-white/10">
      <div className="max-w-4xl mx-auto px-8">
        {/* Copyright */}
        <p className="text-white/40 text-sm tracking-widest uppercase font-light">
          © 2025 Likith. All Rights Reserved.
        </p>
        
        {/* Minimal Links */}
        <div className="flex justify-center space-x-8 mt-8">
          <a href="#" className="text-white/30 hover:text-white text-xs uppercase tracking-widest transition-colors duration-500">
            LinkedIn
          </a>
          <a href="#" className="text-white/30 hover:text-white text-xs uppercase tracking-widest transition-colors duration-500">
            GitHub
          </a>
          <a href="#" className="text-white/30 hover:text-white text-xs uppercase tracking-widest transition-colors duration-500">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;