const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            &copy; {currentYear} AD Masseuse. All rights reserved.
          </p>
          <div className="flex justify-center space-x-4">
            <a 
              href="https://wa.me/27846361368" 
              className="text-gray-600 hover:text-green-500 transition-colors"
              aria-label="WhatsApp Contact"
            >
              <i className="fab fa-whatsapp text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
