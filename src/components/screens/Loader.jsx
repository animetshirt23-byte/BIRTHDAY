import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";

function Loader({ onNext }) {
    const [text, setText] = useState("Creating something special...");

    useEffect(() => {
        const texts = [
            "Creating something special...",
            "Collecting precious moments...",
            "Adding a little magic...",
            "Almost ready..."
        ]
        let textIndex = 0;

        const textInterval = setInterval(() => {
            textIndex = (textIndex + 1) % texts.length;
            setText(texts[textIndex]);
        }, 950);

        const timeout = setTimeout(() => {
            onNext();
        }, 3200);

        return () => {
            clearInterval(textInterval);
            clearTimeout(timeout);
        };
    }, [onNext]);

    return (
        <motion.div
            className="flex flex-col items-center justify-center relative z-20 w-full max-w-md mx-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }} transition={{ duration: 0.5 }}
        >
            {/* Cute Drawing Heart Animation */}
            <div className="relative w-32 h-32 mb-6">
                { }
                <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_0_15px_rgba(244,114,182,0.8)]">
                    <motion.path
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                        fill="transparent"
                        stroke="url(#heartGradient)"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, fill: "rgba(244,114,182,0)" }}
                        animate={{ pathLength: 1.1, fill: "rgba(244,114,182,0.8)" }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                    />
                    <defs>
                        <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#F9A8D4" />
                            <stop offset="100%" stopColor="#F43F5E" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Floating mini sparkles */}
                <motion.div
                    className="absolute top-0 right-0 text-pink-300"
                    animate={{ y: [0, -15, 0], opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <Sparkles size={16} />
                </motion.div>
                <motion.div
                    className="absolute bottom-4 left-0 text-amber-200"
                    animate={{ y: [0, -10, 0], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.7 }}
                >
                    <Star size={12} fill="currentColor" />
                </motion.div>
            </div>

            <motion.div className="h-10">
                <motion.p
                    key={text}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="text-pink-100 text-lg tracking-wider text-center font-medium"
                >
                    {text}
                </motion.p>
            </motion.div>
        </motion.div>
    );
};

export default Loader