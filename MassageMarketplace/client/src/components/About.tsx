import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div 
          ref={ref}
          className="max-w-4xl mx-auto"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out"
          }}
        >
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-gray-800">About My Service</h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative rounded-lg overflow-hidden h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800&q=80" 
                alt="Mobile massage therapy service" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <motion.div 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.p variants={itemVariants} className="text-gray-700 leading-relaxed">
                Take a break from the hustle and treat yourself to a moment of pure relaxation and tranquility. Feeling tired, stressed, or in pain? Reward yourself with an affordable self-care session—all in the comfort of your own home!
              </motion.p>
              
              <motion.div variants={itemVariants} className="bg-beige rounded-lg p-6 shadow-sm">
                <h3 className="font-serif text-xl mb-3 text-sage-dark">How It Works</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <i className="fas fa-check text-sage mt-1 mr-3"></i>
                    <span>Convenient mobile service—I bring all equipment needed</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-sage mt-1 mr-3"></i>
                    <span>Please schedule your session at least 3 days in advance</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-check text-sage mt-1 mr-3"></i>
                    <span>Call-out fee: R150</span>
                  </li>
                  <li className="flex items-start">
                    <i className="fas fa-exclamation-circle text-sage-dark mt-1 mr-3"></i>
                    <span>Note: Clients must provide their own towels</span>
                  </li>
                </ul>
              </motion.div>
              
              <motion.a 
                variants={itemVariants}
                href="https://wa.me/27846361368" 
                className="inline-block bg-sage hover:bg-sage-dark text-white px-6 py-2 rounded transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Your Session
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
