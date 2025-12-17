import { motion } from "framer-motion";

const WhatsAppButton = () => {
  return (
    <motion.a 
      href="https://wa.me/27846361368" 
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300"
      aria-label="Book now on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <i className="fab fa-whatsapp text-2xl"></i>
    </motion.a>
  );
};

export default WhatsAppButton;
