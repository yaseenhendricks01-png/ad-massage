import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="contact" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={ref}
          className="max-w-3xl mx-auto text-center"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out"
          }}
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-6 text-gray-800">Book Your Session</h2>
          <p className="text-gray-600 mb-8">
            To book an appointment, please message me on WhatsApp at least 3 days in advance.
          </p>
          
          <motion.div 
            className="bg-beige rounded-lg p-8 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mb-4">
                <i className="fab fa-whatsapp text-3xl"></i>
              </div>
              <a href="https://wa.me/27846361368" className="text-xl font-medium mb-2">WhatsApp: +27 84 636 1368</a>
              <p className="text-gray-600 max-w-md text-center mb-6">
                The quickest way to reach me and book your home massage therapy session.
              </p>
              <motion.a 
                href="https://wa.me/27846361368" 
                className="inline-block bg-sage hover:bg-sage-dark text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Message Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
