import { motion } from "framer-motion";

const Toast = ({ text }) => {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -30, opacity: 0, scale: 0.6 }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 18,
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
      }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-8 py-4 rounded-full backdrop-blur-3xl bg-black/60 border border-white/10 text-white text-sm font-medium shadow-[0_4px_30px_rgba(0,0,0,0.3)] flex items-center justify-center"
    >
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <span>{text}</span>
      </div>
    </motion.div>
  );
};

export default Toast;
