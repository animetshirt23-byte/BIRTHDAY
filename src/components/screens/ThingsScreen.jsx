import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, MoveRight } from "lucide-react";
import { thingsHeading, thingsILoveAboutYou, thingsSubtext } from "@/data";

export default function ThingsScreen({ onNext }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [flipped, setFlipped] = useState(false);
    const clickLock = useRef(false);

    const handleNext = () => {
        if (clickLock.current) return;

        clickLock.current = true;

        if (currentIndex === thingsILoveAboutYou.length - 1) {
            onNext();
            return;
        }

        setFlipped(false);

        setCurrentIndex((prev) =>
            Math.min(prev + 1, thingsILoveAboutYou.length - 1)
        );
    };

    return (
        <motion.div
            className="flex flex-col items-center w-full z-10 relative h-full py-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
        >

            <div className="bg-linear-to-tr from-white/5 via-white/10 to-[#E5C195]/15 backdrop-blur-xl rounded-[2.5rem] p-5 md:p-7 max-w-lg w-full relative overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,.45)] will-change-transform">
                <h2 className="text-4xl md:text-5xl font-script font-semibold text-pink-200 leading-tight drop-shadow-md text-center mb-2 whitespace-pre-wrap">
                    {thingsHeading}
                </h2>
                <p className="text-sm md:text-base text-blue-100 font-medium text-center">
                    {thingsSubtext}
                </p>
            </div>

            <div className="relative w-55 h-60 md:w-65 md:h-70 perspective-1000 mt-6 md:mt-8">
                {currentIndex < thingsILoveAboutYou.length - 1 && (
                    <div className="absolute inset-0 bg-linear-to-b from-[#FFF8F0] to-[#FCEFD9] rounded-4xl border border-amber-200/80 shadow-md transform scale-[0.95] translate-y-4 -z-10" />
                )}
                {currentIndex < thingsILoveAboutYou.length - 2 && (
                    <div className="absolute inset-0 bg-linear-to-b from-[#FFF5E6] to-[#FFE8C7] rounded-4xl border border-amber-200/50 shadow-sm transform scale-[0.90] translate-y-8 -z-20" />
                )}

                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentIndex}
                        className="absolute inset-0 z-10 cursor-pointer"
                        initial={{ scale: 0.95, y: 20, opacity: 0, rotateZ: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1, rotateZ: currentIndex % 2 === 0 ? -2 : 2 }}
                        exit={{ x: 300, y: 50, opacity: 0, rotateZ: 15, transition: { duration: 0.4, ease: "easeIn" } }}
                        style={{ perspective: 1000 }}
                        onClick={() => !flipped && setFlipped(true)}
                    >
                        <motion.div
                            className="w-full h-full relative"
                            style={{ transformStyle: "preserve-3d" }}
                            animate={{ rotateY: flipped ? 180 : 0 }}
                            transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                        >

                            {/* FRONT OF CARD */}
                            <div
                                className="absolute inset-0 w-full h-full rounded-4xl bg-linear-to-b from-[#FFF8F0] to-[#FCEFD9] border border-amber-200 shadow-[0_20px_40px_rgba(0,0,0,.25)] flex flex-col items-center justify-center overflow-hidden"
                                style={{ backfaceVisibility: "hidden" }}
                            >
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.05)_0%,transparent_70%)]" />

                                <span className="text-6xl md:text-7xl font-script text-pink-400 drop-shadow-sm mb-6">
                                    #{currentIndex + 1}
                                </span>

                                <motion.p
                                    className="text-pink-500 font-medium text-sm flex items-center gap-2 bg-pink-50/80 px-4 py-2 rounded-full border border-pink-200/60 shadow-sm will-change-transform"
                                    animate={{ y: [0, -3, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    Tap to flip <Sparkles size={14} className="text-pink-400" />
                                </motion.p>
                            </div>

                            {/* BACK OF CARD */}
                            <div
                                className="absolute inset-0 w-full h-full rounded-4xl bg-linear-to-b from-[#FFF5E6] to-[#FFE8C7] border border-amber-200 shadow-[0_20px_40px_rgba(0,0,0,.25)] flex flex-col items-center justify-center p-6 text-center"
                                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                            >
                                <Heart className="w-10 h-10 text-pink-400 mb-4 drop-shadow-sm" fill="#f472b6" />
                                <p className="md:text-lg text-amber-950 font-medium leading-relaxed">
                                    {thingsILoveAboutYou[currentIndex]}
                                </p>
                            </div>

                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-col items-center justify-start h-20 w-full relative">
                <p className="text-white/80 font-medium tracking-wider mb-4 text-sm md:text-base">
                    {currentIndex + 1} / {thingsILoveAboutYou.length}
                </p>

                <AnimatePresence>
                    {flipped && (
                        <motion.div
                            initial={{ opacity: 0, y: 25, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="text-center flex justify-center"
                        >
                            <motion.button
                                key="nextBtn"
                                onClick={handleNext}
                                onAnimationComplete={() => {
                                    clickLock.current = false;
                                }}
                                className="px-10 py-3 bg-linear-to-r from-pink-400 to-pink-500 hover:from-pink-300 hover:to-pink-400 text-white rounded-xl font-semibold md:text-lg shadow-[0_5px_20px_rgba(244,114,182,0.4)] transition-all flex items-center gap-2 will-change-transform"
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            >
                                {currentIndex === thingsILoveAboutYou.length - 1 ? (
                                    <>Continue <MoveRight className="w-5 h-5" /></>
                                ) : (
                                    <>Next <MoveRight className="w-5 h-5" /></>
                                )}
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}