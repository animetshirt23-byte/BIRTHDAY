import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react"
import { firstHeading, firstSubtext } from "@/data";

function WelcomeScreen({ onNext, isDecorated, setIsDecorated }) {
    const handleAction = () => {
        if (!isDecorated) {
            setIsDecorated(true);
        } else {
            onNext();
        }
    };

    return (
        <motion.div
            className="flex flex-col items-center justify-center text-center z-10 relative w-full will-change-transform"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8 }}
        >
            <div className="bg-linear-to-tr from-white/5 via-white/10 to-[#E5C195]/15 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 max-w-lg w-full relative overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,.45)] will-change-transform">

                <motion.div
                    className="w-40 h-40 md:w-48 md:h-48 mx-auto mb-8 relative rounded-4xl p-2 bg-white/10 shadow-inner backdrop-blur-md"
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="w-full h-full rounded-3xl overflow-hidden bg-pink-100/20 flex items-center justify-center border border-white/20">
                        <img
                            src="/gifs/first.gif"
                            alt="hey"
                            className="h-28 md:h-36"
                        />
                    </div>
                </motion.div>

                <h1 className="text-5xl md:text-6xl font-script font-semibold tracking-wide leading-tight text-transparent bg-clip-text bg-linear-to-b from-pink-100 to-pink-300 mb-4 md:mb-6 drop-shadow-md">
                    {firstHeading}
                </h1>

                <div className="min-h-24 flex items-center justify-center mb-4 md:mb-6">
                    <AnimatePresence mode="wait">
                        {!isDecorated ? (
                            <motion.p
                                key="empty"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="text-lg md:text-xl text-blue-100/90 leading-relaxed"
                            >
                                {firstSubtext[0]}
                            </motion.p>
                        ) : (
                            <motion.p
                                key="decorated"
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{duration: 0.5 ,delay: 0.7 }}
                                className="text-lg md:text-xl text-blue-100/90 leading-relaxed"
                            >
                                {firstSubtext[1]}
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>

                <motion.button
                    onClick={handleAction}
                    className="w-full py-4 bg-linear-to-r from-pink-400 to-pink-500 hover:from-pink-300 hover:to-pink-400 text-white rounded-2xl font-semibold md:text-lg shadow-[0_0_30px_rgba(244,114,182,0.4)] transition-all flex items-center justify-center gap-2 will-change-transform"
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                >
                    {!isDecorated ? (
                        <>
                            <Sparkles className="w-5 h-5" /> Let's Decorate
                        </>
                    ) : (
                        <>
                            Let's Begin <Heart className="w-5 h-5 fill-white" />
                        </>
                    )}
                </motion.button>
            </div>
        </motion.div>
    );
};

export default WelcomeScreen