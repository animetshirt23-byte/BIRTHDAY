import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail } from "lucide-react";
import confetti from "canvas-confetti";
import { birthdayWish, cakeScreenHeading, cakeScreenSubtext } from "@/data";

const colors = [
  "#FFD700",
  "#FFDF5D",
  "#F6C453",
  "#FFF1B8",
  "#F9A8D4",
  "#FBCFE8",
  "#C4B5FD",
  "#93C5FD"
];

function CakeScreen({ onNext }) {
  const [phase, setPhase] = useState('hug');
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const allBlownOut = candles.every(c => !c);

  useEffect(() => {
    if (phase === 'hug') {
      const timer = setTimeout(() => setPhase('cake'), 3000);
      return () => clearTimeout(timer);
    }
    if (phase === 'cake' && allBlownOut) {
      celebrate();
      const timer = setTimeout(() => setPhase('wishes'), 2500);
      return () => clearTimeout(timer);
    }
  }, [phase, allBlownOut]);

  const blowCandle = (index) => {
    if (!candles[index]) return;
    const newCandles = [...candles];
    newCandles[index] = false;
    setCandles(newCandles);
  };

  const celebrate = () => {
    const count = 100;

    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        colors,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });

    fire(0.2, {
      spread: 60,
    });

    fire(0.35, {
      spread: 80,
      decay: 0.91,
      scalar: 0.8
    });

    fire(0.1, {
      spread: 100,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.1,
      shapes: ["circle"]
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      scalar: 1.4,
      shapes: ["circle"]
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center z-10 relative will-change-transform">
      <AnimatePresence mode="wait">

        {/* HUG PHASE */}
        {phase === 'hug' && (
          <motion.div
            key="hug" className="text-center flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8 }}
          >
            {/* Cute Hug GIF */}
            <img
              src="https://media.tenor.com/KTNxj9rUUZYAAAAi/peach-goma.gif"
              alt="Cute bear hug"
              className="w-48 h-48 md:w-64 md:h-64 object-contain mb-8"
            />
            <h2 className="text-4xl md:text-6xl font-script font-semibold text-pink-200 leading-tight">Sending a big hug...</h2>
            <p className="text-xl text-blue-200 font-cute mt-4">Before we cut the cake!</p>
          </motion.div>
        )}

        {/* CAKE PHASE */}
        {phase === 'cake' && (
          <motion.div
            key="cake" className="flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-script font-semibold leading-tight text-white mb-2">{cakeScreenHeading}</h2>
            <p className="text-lg text-balance text-pink-200 mb-16">{cakeScreenSubtext}</p>

            <div className="relative mt-10">
              <div className="absolute -top-14 left-0 w-full flex justify-center gap-4 z-20">
                {candles.map((isLit, i) => (
                  <div key={i} className="relative flex flex-col items-center">
                    <div
                      className="absolute -top-10 w-12 h-16 cursor-pointer flex items-end justify-center pb-1 touch-manipulation z-30"
                      onClick={() => blowCandle(i)}
                    >
                      {isLit ? (
                        <div className="candle-flame w-4 h-6 bg-linear-to-t from-yellow-300 to-orange-500 rounded-[50%_50%_20%_20%] shadow-[0_0_15px_#f97316]" />
                      ) : (
                        <motion.div
                          initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -20, scale: 2 }} transition={{ duration: 1 }}
                          className="w-2 h-2 rounded-full bg-slate-400 blur-[2px]"
                        />
                      )}
                    </div>
                    <div className="w-3 h-14 bg-white rounded-md border border-pink-200 mt-2 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#fbcfe8_5px,#fbcfe8_10px)] shadow-sm" />
                  </div>
                ))}
              </div>

              <div className="relative z-10 w-64 h-32">
                {/* Top layer frosting */}
                <div className="absolute top-0 w-full h-12 bg-pink-300 rounded-[50%] shadow-inner z-10" />
                {/* Drips */}
                <div className="absolute top-6 w-full flex justify-between px-1 z-10">
                  {[6, 8, 5, 9, 7, 6, 8].map((h, i) => (
                    <div key={i} className={`w-6 bg-pink-300 rounded-b-full`} style={{ height: `${h * 4}px` }} />
                  ))}
                </div>
                {/* Cake base */}
                <div className="absolute top-6 w-full h-24 bg-pink-100 rounded-b-3xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-b-4 border-pink-300 overflow-hidden">
                  {/* Middle filling line */}
                  <div className="absolute top-1/2 w-full h-2 bg-pink-400 opacity-50" />
                </div>
                {/* Plate */}
                <div className="absolute -bottom-4 -left-4 w-[115%] h-10 bg-slate-100/20 backdrop-blur-md rounded-[50%] -z-10 shadow-xl border border-white/30" />
              </div>
            </div>

          </motion.div>
        )}

        {/* WISHES PHASE */}
        {phase === 'wishes' && (
          <motion.div
            key="wishes" className="text-center z-20"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          >
            <motion.img
              src="https://media.tenor.com/l2QU5JIn6q0AAAAi/happy-birthday.gif"
              alt="Cute celebration"
              className="h-40 mx-auto mb-6"
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            />
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-5xl md:text-6xl font-script font-bold leading-tight text-pink-100 mb-8 drop-shadow-[0_0_20px_rgba(244,114,182,0.4)]">{birthdayWish}</motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}>
              <motion.button
                onClick={onNext}
                className="px-8 py-4 bg-yellow-300 text-slate-950 rounded-2xl font-semibold md:text-lg shadow-[0_5px_20px_rgba(250,204,21,0.4)] flex items-center justify-center mx-auto gap-2 will-change-transform"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Open Your Letter <Mail className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CakeScreen