import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MoveRight } from "lucide-react";
import { afterAgeText, ageCounterHeading, ageCounterSubtext, personAge } from "@/data";

const SlotColumn = ({ value, status, delayStop, onComplete }) => {
    const [strip, setStrip] = useState([]);

    useEffect(() => {
        const arr = ["?"];
        for (let i = 0; i < 30; i++) {
            arr.push(Math.floor(Math.random() * 10));
        }
        arr.push(value);
        setStrip(arr);
    }, [value]);

    return (
        <div className="relative w-20 h-28 md:w-26 md:h-34 bg-white/10 rounded-3xl border border-white/20 shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)] overflow-hidden backdrop-blur-md">
            <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60 pointer-events-none z-10" />

            {strip.map((num, idx) => (
                <motion.div
                    key={idx}
                    className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
                    initial={{ y: `${idx * 100}%` }}
                    animate={{
                        y: status !== "idle" ? `${(idx - (strip.length - 1)) * 100}%` : `${idx * 100}%`
                    }}
                    transition={{
                        duration: delayStop / 1000,
                        ease: [0.15, 0.85, 0.35, 1],
                    }}
                    onAnimationComplete={() => {
                        if (status === "spinning" && idx === strip.length - 1 && onComplete) {
                            onComplete();
                        }
                    }}
                >
                    <span className="text-[3.75rem] md:text-[5.5rem] font-bold text-transparent bg-clip-text bg-linear-to-b from-amber-200 to-yellow-400 drop-shadow-md">
                        {num}
                    </span>
                </motion.div>
            ))}
        </div>
    );
};

function AgeCounterScreen({ onNext, targetAge = personAge }) {
    const [status, setStatus] = useState("idle"); // idle, spinning, done

    const startSpin = () => {
        setStatus("spinning");
    };

    const tens = Math.floor(targetAge / 10);
    const ones = targetAge % 10;


    return (
        <motion.div
            className="flex flex-col items-center justify-center text-center z-10 relative w-full will-change-transform"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8 }}
        >
            <div className="bg-linear-to-tr from-white/5 via-white/10 to-[#E5C195]/15 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 max-w-lg w-full relative overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,.45)] will-change-transform">

                <h2 className="text-4xl md:text-5xl font-script font-semibold text-pink-200 mb-4 drop-shadow-md">
                    {ageCounterHeading}
                </h2>

                <p className="text-lg md:text-xl text-blue-100/90 mb-7">
                    {ageCounterSubtext}
                </p>

                <div className="flex justify-center gap-4 md:gap-6 mb-7">
                    <SlotColumn value={tens} status={status} delayStop={2500} />
                    <SlotColumn
                        value={ones}
                        status={status}
                        delayStop={3200}
                        onComplete={() => setStatus("done")}
                    />
                </div>

                {/* Dynamic Buttons & Text Area */}
                <div className="min-h-18 flex flex-col items-center justify-center">
                    <AnimatePresence mode="wait">
                        {status === "idle" && (
                            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                <motion.button
                                    onClick={startSpin}
                                    className="px-8 py-4 bg-linear-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-white rounded-2xl font-semibold md:text-lg shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all flex items-center gap-2 will-change-transform"
                                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                >
                                    <Sparkles className="w-5 h-5" /> Reveal
                                </motion.button>
                            </motion.div>
                        )}

                        {status === "spinning" && (
                            <motion.p key="spinning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xl text-amber-200 animate-pulse">
                                Let's find out... ✨
                            </motion.p>
                        )}

                        {status === "done" && (
                            <motion.div key="done" initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex flex-col items-center w-full">
                                <p className="text-xl md:text-2xl text-pink-200 font-bold mb-6 leading-relaxed">
                                    {targetAge} {afterAgeText}
                                </p>

                                <motion.button
                                    onClick={onNext}
                                    className="px-8 py-4 w-full bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-2xl font-semibold md:text-lg transition-all flex items-center justify-center gap-2 will-change-transform"
                                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                >
                                    Continue <MoveRight className="w-5 h-5" />
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </motion.div>
    );
};

export default AgeCounterScreen