import { useState, useEffect } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-40 w-full bg-white bg-opacity-95 shadow-sm transition-shadow ${isScrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <a href="#" className="text-sage text-2xl font-serif font-medium">AD Masseuse</a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <a href="#about" className="text-gray-700 hover:text-sage-dark transition-colors">About</a>
            <a href="#services" className="text-gray-700 hover:text-sage-dark transition-colors">Services</a>
            <a href="#contact" className="text-gray-700 hover:text-sage-dark transition-colors">Contact</a>
            <a 
              href="https://wa.me/27846361368" 
              className="bg-sage text-white px-4 py-1 rounded hover:bg-sage-dark transition-colors"
            >
              Book Now
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} mt-4 pb-2`}>
          <div className="flex flex-col space-y-3">
            <a 
              href="#about" 
              className="text-gray-700 hover:text-sage-dark transition-colors"
              onClick={closeMenu}
            >
              About
            </a>
            <a 
              href="#services" 
              className="text-gray-700 hover:text-sage-dark transition-colors"
              onClick={closeMenu}
            >
              Services
            </a>
            <a 
              href="#contact" 
              className="text-gray-700 hover:text-sage-dark transition-colors"
              onClick={closeMenu}
            >
              Contact
            </a>
            <a 
              href="https://wa.me/27846361368" 
              className="bg-sage text-white px-4 py-2 rounded text-center hover:bg-sage-dark transition-colors"
              onClick={closeMenu}
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
