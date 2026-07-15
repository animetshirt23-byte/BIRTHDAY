import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, RefreshCcw } from "lucide-react";
import { endingScreenHeading, endingScreenSubtext, finalHeading, finalSubtext } from "@/data";

function EndingScreen({ onRestart }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsOpen(true);

    setTimeout(() => {
      setShowCard(true);
    }, 900);
  };

  const sparks = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 350,
    y: (Math.random() - 1) * 350,
    scale: Math.random() * 0.8 + 0.4,
    rotation: Math.random() * 360,
    color: ['#F9A8D4', '#FDE047', '#ffffff', '#F472B6'][Math.floor(Math.random() * 4)]
  }));

  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full z-10 relative will-change-transform"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
    >
      <AnimatePresence mode="wait">

        {!showCard ? (
          <motion.div
            key="gift-box-stage"
            className="flex flex-col items-center justify-center w-full will-change-transform"
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-script text-pink-200 mb-4 drop-shadow-md tracking-wider text-center"
              animate={{ opacity: isOpen ? 0 : 1 }}
            >
              {endingScreenHeading}
            </motion.h2>
            <motion.p
              animate={{ opacity: isOpen ? 0 : 1 }}
              className="text-lg md:text-xl text-blue-100 font-medium mb-12"
            >
              {endingScreenSubtext}
            </motion.p>

            <div
              className="relative w-48 h-56 flex flex-col items-center justify-end z-10 cursor-pointer"
              onClick={handleOpenGift}
            >
              {isOpen && sparks.map(spark => (
                <motion.div
                  key={spark.id}
                  className="absolute bottom-20 left-1/2 w-4 h-4 rounded-full will-change-transform"
                  style={{ backgroundColor: spark.color }}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x: spark.x,
                    y: spark.y,
                    scale: spark.scale,
                    rotate: spark.rotation,
                    opacity: 0
                  }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                >
                  <Sparkles className="w-full h-full text-current mix-blend-screen" />
                </motion.div>
              ))}

              <motion.div
                className="w-52 h-14 bg-linear-to-r from-pink-400 to-pink-500 rounded-lg absolute top-12 z-20 flex justify-center shadow-[0_10px_20px_rgba(0,0,0,0.25)] border-b-4 border-pink-600 will-change-transform"
                animate={
                  isOpen
                    ? { y: -180, x: 40, rotate: 25, opacity: 0, scale: 0.8 }
                    : { y: [0, -5, 0], rotate: [0, 2, -2, 0] }
                }
                transition={
                  isOpen
                    ? { duration: 0.8, ease: "easeOut" }
                    : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                }
                whileHover={!isOpen ? { scale: 1.05 } : {}}
              >
                <div className="absolute -top-12 flex gap-1">
                  <div className="w-14 h-14 border-[6px] border-yellow-300 shadow-sm" style={{ borderRadius: '50% 50% 0 50%', transform: 'rotate(45deg)' }} />
                  <div className="w-14 h-14 border-[6px] border-yellow-300 shadow-sm" style={{ borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)' }} />
                </div>
                <div className="w-12 h-full bg-linear-to-r from-yellow-300 to-yellow-400 shadow-inner" />
              </motion.div>

              <motion.div
                className="w-48 h-32 bg-linear-to-br from-pink-500 to-pink-600 rounded-b-xl flex justify-center shadow-2xl relative overflow-hidden"
                animate={isOpen ? { scale: 0.8, opacity: 0, y: 50 } : {}}
                transition={{ duration: 0.6, ease: "easeIn" }}
              >
                <div className="absolute inset-0 shadow-[inset_0_20px_20px_rgba(0,0,0,0.2)] pointer-events-none" />
                <div className="w-12 h-full bg-linear-to-r from-yellow-400 to-yellow-500 shadow-[0_0_15px_rgba(0,0,0,0.15)]" />
              </motion.div>

            </div>
          </motion.div>

        ) : (

          <motion.div
            key="final-card-stage"
            className="glass-card rounded-[2.5rem] p-8 md:p-12 max-w-3xl w-full relative z-10 flex flex-col items-center text-center will-change-transform"
            initial={{ y: 50, scale: 0.9, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,114,182,0.15)_0%,transparent_70%)] pointer-events-none rounded-[2.5rem]" />

            <motion.div
              className="w-32 h-32 md:w-40 md:h-40 mb-8 rounded-full border-2 border-pink-200/20 shadow-[0_0_40px_rgba(255,255,255,0.15)] bg-white/10 backdrop-blur-sm flex items-center justify-center overflow-hidden relative"
              initial={{ scale: 0, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            >
              <img src="/gifs/last.gif" alt="cute gif" className="w-full h-full object-contain" />
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-script text-transparent bg-clip-text bg-linear-to-r from-pink-200 via-white to-pink-200 mb-6 drop-shadow-lg leading-tight"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              {finalHeading}
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-blue-100/90 font-medium mb-10 leading-relaxed max-w-2xl mx-auto drop-shadow-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              {finalSubtext}
            </motion.p>

            {/* The End Divider */}
            <motion.div
              className="flex items-center justify-center gap-4 w-full mb-10 opacity-70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 2.2, duration: 1 }}
            >
              <div className="h-px w-12 bg-linear-to-r from-transparent to-pink-300" />
              <span className="font-script text-2xl text-pink-200 tracking-widest">~ The End ~</span>
              <div className="h-px w-12 bg-linear-to-l from-transparent to-pink-300" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.8, duration: 0.8 }}
            >
              <motion.button
                onClick={onRestart}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold md:text-lg shadow-[0_5px_20px_rgba(0,0,0,0.25)] transition-all flex items-center gap-2 border border-white/20 backdrop-blur-md"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <RefreshCcw className="w-5 h-5 text-pink-300" /> Experience it again
              </motion.button>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default EndingScreen