import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight } from 'lucide-react';
import { ballonWords, balloonScreenHeading, balloonScreenSubtext } from '@/data';

function BalloonScreen({ onNext }) {
    const initialBalloons = [
        { id: 1, word: ballonWords[0].word, emoji: ballonWords[0].emoji, light: "#F9A8D4", dark: "#DB2777", left: "5%", top: "10%" },
        { id: 2, word: ballonWords[1].word, emoji: ballonWords[1].emoji, light: "#93C5FD", dark: "#2563EB", left: "55%", top: "0%" },
        { id: 3, word: ballonWords[2].word, emoji: ballonWords[2].emoji, light: "#D8B4FE", dark: "#9333EA", left: "15%", top: "45%" },
        { id: 4, word: ballonWords[3].word, emoji: ballonWords[3].emoji, light: "#FDE047", dark: "#EAB308", left: "65%", top: "40%" },
        { id: 5, word: ballonWords[4].word, emoji: ballonWords[4].emoji, light: "#FCA5A5", dark: "#DC2626", left: "40%", top: "20%" },
    ];

    const [balloons, setBalloons] = useState(initialBalloons);
    const allPopped = balloons.every(b => b.popped);

    const popBalloon = (id) => {
        setBalloons(prev => prev.map(b => b.id === id ? { ...b, popped: true } : b));
    };

    const CustomBalloon = ({ light, dark }) => {
        const uniqueId = dark.replace('#', ''); // Unique ID for SVG gradients
        return (
            <svg viewBox="0 0 100 140" className="w-20 h-28 md:w-25 md:h-35 drop-shadow-xl">
                <defs>
                    <radialGradient id={`grad-${uniqueId}`} cx="30%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                        <stop offset="15%" stopColor={light} />
                        <stop offset="100%" stopColor={dark} />
                    </radialGradient>
                </defs>
                <ellipse cx="50" cy="60" rx="45" ry="55" fill={`url(#grad-${uniqueId})`} />
                <path d="M45 115 L55 115 L50 125 Z" fill={dark} />
            </svg>
        );
    };

    return (
        <motion.div
            className="flex flex-col items-center w-full z-10 relative h-full will-change-transform"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.8 }}
        >
            <div className="bg-linear-to-tr from-white/5 via-white/10 to-[#E5C195]/15 backdrop-blur-xl rounded-[2.5rem] p-5 md:p-7 max-w-lg w-full relative overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,.45)] will-change-transform">
                <h2 className="text-4xl md:text-5xl font-script font-semibold text-pink-200 leading-tight drop-shadow-md text-center mb-2">
                    {balloonScreenHeading}
                </h2>
                <p className="text-sm md:text-base text-blue-100 font-medium text-center">
                    {balloonScreenSubtext}
                </p>
            </div>

            <div className="relative w-full max-w-sm h-65 md:h-85 mt-8 mb-4">
                {balloons.map((balloon, idx) => (
                    <div
                        key={balloon.id}
                        className="absolute flex flex-col items-center justify-center w-24 md:w-32"
                        style={{ left: balloon.left, top: balloon.top }}
                    >
                        <AnimatePresence mode="popLayout">
                            {!balloon.popped ? (
                                <motion.div
                                    className="cursor-pointer flex flex-col items-center touch-manipulation origin-bottom will-change-transform"
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{
                                        scale: 1,
                                        opacity: 1,
                                        y: [-4, 4, -4],
                                        rotate: [-3, 3, -3]
                                    }}
                                    transition={{
                                        scale: { duration: 0.5 },
                                        opacity: { duration: 0.5 },
                                        y: { duration: 3.5, repeat: Infinity, delay: idx * 0.4, ease: "easeInOut" },
                                        rotate: { duration: 4.5, repeat: Infinity, delay: idx * 0.2, ease: "easeInOut" }
                                    }}
                                    exit={{ scale: 1.5, opacity: 0, filter: "blur(8px)", transition: { duration: 0.25 } }}
                                    onClick={() => popBalloon(balloon.id)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <CustomBalloon light={balloon.light} dark={balloon.dark} />

                                    {/* Curved subtle thread */}
                                    <svg width="20" height="50" className="relative -z-10 -mt-4 opacity-60">
                                        <path d="M 10 0 Q 20 25 10 50" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.2" />
                                    </svg>
                                </motion.div>
                            ) : (
                                <motion.div
                                    className="absolute top-2 text-center z-20 flex flex-col items-center justify-center w-full pointer-events-none"
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1.2, opacity: 1, y: -10 }}
                                    transition={{ type: "spring", bounce: 0.6 }}
                                >
                                    <span className="text-2xl mb-1 drop-shadow-md">{balloon.emoji}</span>
                                    <span className="text-xl md:text-2xl font-script text-pink-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-semibold tracking-wide bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                                        {balloon.word}
                                    </span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            <div className="h-5 flex items-center justify-center w-full">
                <AnimatePresence>
                    {allPopped && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                        >
                            <motion.button
                                onClick={onNext}
                                className="px-8 py-4 bg-linear-to-r from-pink-400 to-pink-500 hover:from-pink-300 hover:to-pink-400 text-white rounded-2xl font-semibold md:text-lg shadow-[0_5px_20px_rgba(244,114,182,0.4)] transition-all flex items-center gap-2 will-change-transform"
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            >
                                Cute Memories <MoveRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default BalloonScreen