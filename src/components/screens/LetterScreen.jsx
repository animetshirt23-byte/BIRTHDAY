import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, MoveRight } from "lucide-react";
import { message, messageStarting } from "@/data";

function LetterScreen({ onNext }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            className="flex flex-col items-center justify-center w-full z-10 relative h-full py-4"
            initial={{
                opacity: 0,
                y: 30,
                scale: 0.96
            }}
            animate={{
                opacity: 1,
                y: 0,
                scale: 1
            }}
            exit={{
                opacity: 0,
                y: -20,
                scale: 1.03,
                filter: "blur(8px)"
            }}
            transition={{ duration: 0.8 }}
        >
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    // STARTING STATE: The Floating Heart
                    <motion.div
                        key="heart-button"
                        className="flex flex-col items-center justify-center cursor-pointer will-change-transform"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)", transition: { duration: 0.5 } }}
                        onClick={() => setIsOpen(true)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.06, 1],
                                dropShadow: [
                                    "0px 0px 20px rgba(244,114,182,0.4)",
                                    "0px 0px 30px rgba(244,114,182,0.7)",
                                    "0px 0px 20px rgba(244,114,182,0.4)"
                                ]
                            }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="relative will-change-transform"
                        >
                            <Heart className="w-32 h-32 text-pink-500 drop-shadow-[0_0_30px_rgba(244,114,182,0.6)]" fill="#EC4899" />
                            <Sparkles className="absolute -top-4 -right-4 w-7 h-7 text-yellow-300 animate-pulse" />
                            <Sparkles className="absolute -bottom-2 -left-3 w-5 h-5 text-pink-300 animate-pulse" />
                        </motion.div>
                        <motion.p
                            className="mt-8 text-2xl font-semibold font-script text-pink-200 tracking-wider bg-white/5 px-6 py-2 rounded-full border border-pink-300/30 backdrop-blur-sm text-center will-change-transform"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            Tap the heart...
                        </motion.p>
                    </motion.div>
                ) : (
                    // OPENED STATE: The Glass Letter
                    <motion.div
                        key="letter-content"
                        className="glass-card rounded-[2.5rem] p-6 md:p-10 max-w-xl w-full relative overflow-hidden mt-4"
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        {/* Soft background glow inside the card */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.15)_0%,transparent_70%)] pointer-events-none" />

                        <motion.div
                            className="w-28 h-28 md:w-32 md:h-32 mx-auto mb-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.06)] flex items-center justify-center overflow-hidden"
                            initial={{ scale: 0, opacity: 0, rotate: -10 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                        >
                            <img src="/gifs/flowers.gif" alt="flowers gif" className="w-full h-full object-contain" />
                        </motion.div>

                        <motion.h2
                            className="text-4xl md:text-5xl font-script text-transparent bg-clip-text bg-linear-to-r from-pink-300 to-amber-200 mb-6 text-center drop-shadow-sm leading-tight"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                        >
                            {messageStarting}
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1 }}
                            className="mb-8 whitespace-pre-wrap max-h-48 text-white/90 md:text-lg overflow-y-scroll">
                            {message}
                        </motion.div>

                        <motion.div
                            className="flex justify-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 2.2, duration: 0.8 }}
                        >
                            <motion.button
                                onClick={onNext}
                                className="px-10 py-4 bg-linear-to-r from-pink-400 to-pink-500 hover:from-pink-300 hover:to-pink-400 text-white rounded-2xl font-semibold md:text-lg shadow-[0_5px_20px_-10px_rgba(244,114,182,0.4)] transition-all flex items-center gap-2 will-change-transform"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                One last thing <MoveRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
export default LetterScreen