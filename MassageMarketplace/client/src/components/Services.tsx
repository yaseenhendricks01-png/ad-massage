import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import WomenFacial from "../assets/Facial - W.png";
import MenFacial from "../assets/Facial - M.png";
import FootMassage from "../assets/Foot Massage.png";

const Services = () => {
  const [activeTab, setActiveTab] = useState("women");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-beige">
      <div 
        ref={ref}
        className="container mx-auto px-4"
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.8s ease-out, transform 0.8s ease-out"
        }}
      >
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-12 text-gray-800">My Services</h2>
        
        {/* Service Tabs */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex justify-center border-b border-gray-300">
            <button 
              onClick={() => handleTabChange("women")}
              className={`px-6 py-3 text-lg font-medium focus:outline-none ${
                activeTab === "women" ? "text-sage border-b-2 border-sage" : "text-gray-600"
              }`}
            >
              Women's Services
            </button>
            <button 
              onClick={() => handleTabChange("men")}
              className={`px-6 py-3 text-lg font-medium focus:outline-none ${
                activeTab === "men" ? "text-sage border-b-2 border-sage" : "text-gray-600"
              }`}
            >
              Men's Services
            </button>
          </div>
        </div>
        
        {/* Women's Services Content */}
        {activeTab === "women" && (
          <motion.div 
            className="max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Facial Service */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden mb-8 transform transition-all hover:shadow-md">
              <div className="md:flex">
                <div className="md:w-1/3 h-64 md:h-auto">
                  <img 
                    src={WomenFacial} 
                    alt="Women's facial massage treatment" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-gray-800 mb-2 sm:mb-0">Facial</h3>
                      <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                        <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">1 hr</span>
                        <span className="font-medium text-xl sm:ml-3">R230</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Includes: Deep tissue cleanse, Deep tissue massage, Remove fine hairs, Exfoliate face, Light massage, Head massage, Tint & thread brows (Optional)
                    </p>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Facial treatment" className="self-start mt-2 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
            </motion.div>
            
            <motion.h3 variants={itemVariants} className="text-2xl font-serif text-center mb-6 text-gray-800">Upper Body</motion.h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {/* Back, neck & head */}
              <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden transform transition-all hover:shadow-md">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-serif text-gray-800">Back, neck & head</h4>
                    <div className="ml-4">
                      <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full">45 min</span>
                      <span className="font-medium text-lg ml-3">R200</span>
                    </div>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Back, neck & head treatment" className="mt-4 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </motion.div>
              
              {/* Back, neck & exfoliate */}
              <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden transform transition-all hover:shadow-md">
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                    <h4 className="text-xl font-serif text-gray-800 mb-2 sm:mb-0">Back, neck & exfoliate</h4>
                    <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                      <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">45 min</span>
                      <span className="font-medium text-lg sm:ml-3">R230</span>
                    </div>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Back, neck & exfoliate treatment" className="mt-4 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </motion.div>
              
              {/* Back, neck, head, exfoliate & hot stones */}
              <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden transform transition-all hover:shadow-md md:col-span-2">
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                    <h4 className="text-xl font-serif text-gray-800 mb-2 sm:mb-0">Back, neck, head, exfoliate & hot stones</h4>
                    <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                      <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">1 hr</span>
                      <span className="font-medium text-lg sm:ml-3">R260</span>
                    </div>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Back, neck, head, exfoliate & hot stones treatment" className="mt-4 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </motion.div>
            </div>
            
            <motion.h3 variants={itemVariants} className="text-2xl font-serif text-center mb-6 text-gray-800">Lower Body</motion.h3>
            
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              {/* Legs & foot massage */}
              <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden transform transition-all hover:shadow-md">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-serif text-gray-800">Legs & foot massage</h4>
                    <div className="ml-4">
                      <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full">45 min</span>
                      <span className="font-medium text-lg ml-3">R200</span>
                    </div>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Legs & foot massage" className="mt-4 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </motion.div>
              
              {/* Full feet treatment */}
              <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden transform transition-all hover:shadow-md">
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                    <h4 className="text-xl font-serif text-gray-800 mb-2 sm:mb-0">Full feet treatment</h4>
                    <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                      <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">1 hr 20 min</span>
                      <span className="font-medium text-lg sm:ml-3">R250</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">
                    Includes: Exfoliate the foot, Push cuticles back, Scrub heels, Buff toenails, Oil care, Toenail cutting (including ingrown nails), Massage
                  </p>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Full feet treatment" className="mt-4 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </motion.div>
            </div>
            
            {/* Full Body Massage */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden mb-8 transform transition-all hover:shadow-md">
              <div className="md:flex">
                <div className="md:w-1/3 h-64 md:h-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=800&q=80" 
                    alt="Full body massage therapy" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-gray-800 mb-2 sm:mb-0">Full Body Massage</h3>
                      <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                        <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">1 hr 30 min</span>
                        <span className="font-medium text-xl sm:ml-3">R450</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Head, facial, neck, back, arms, hands, legs & feet<br />
                      (Optional: Hot stones or back scrub)
                    </p>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Full Body Massage" className="self-start mt-2 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
        
        {/* Men's Services Content */}
        {activeTab === "men" && (
          <motion.div 
            className="max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Facial Service */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden mb-8 transform transition-all hover:shadow-md">
              <div className="md:flex">
                <div className="md:w-1/3 h-64 md:h-auto">
                  <img 
                    src={MenFacial} 
                    alt="Men's facial and beard treatment" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-gray-800 mb-2 sm:mb-0">Facial</h3>
                      <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                        <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">1 hr</span>
                        <span className="font-medium text-xl sm:ml-3">R230</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Includes: Deep tissue cleanse, Deep tissue massage, Remove fine hairs, Exfoliate face, Light massage, Head massage, Beard treatment: Oil treatment, Wash, Trim
                    </p>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Men's Facial treatment" className="self-start mt-2 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
            </motion.div>
            
            {/* Full Feet Treatment */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-sm overflow-hidden mb-8 transform transition-all hover:shadow-md">
              <div className="md:flex">
                <div className="md:w-1/3 h-64 md:h-auto">
                  <img 
                    src={FootMassage} 
                    alt="Professional foot treatment" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-gray-800 mb-2 sm:mb-0">Full Feet Treatment</h3>
                      <div className="sm:ml-4 flex flex-col sm:flex-row sm:items-center">
                        <span className="bg-sage-light text-sage-dark text-sm px-3 py-1 rounded-full mb-1 sm:mb-0">1 hr 20 min</span>
                        <span className="font-medium text-xl sm:ml-3">R250</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Includes: Exfoliate the foot, Push cuticles back, Scrub heels, Buff toenails, Oil care, Toenail cutting (including ingrown nails), Massage
                    </p>
                  </div>
                  <a href="https://wa.me/27846361368?text=I'd like to book a Men's Full feet treatment" className="self-start mt-2 text-sage hover:text-sage-dark transition-colors flex items-center">
                    <span>Book this service</span>
                    <i className="fas fa-arrow-right ml-2"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Services;
