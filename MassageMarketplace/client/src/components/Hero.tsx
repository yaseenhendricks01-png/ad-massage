import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section 
      id="hero" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1519823551278-64ac92734fb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <motion.div 
        className="relative z-10 text-center text-white px-4 max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-serif mb-4">AD Masseuse</h1>
        <p className="text-xl md:text-2xl font-light mb-8">"Relax. Rejuvenate. Right at Home."</p>
        <motion.a 
          href="https://wa.me/27846361368" 
          className="inline-block bg-sage hover:bg-sage-dark text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Book Now on WhatsApp
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
