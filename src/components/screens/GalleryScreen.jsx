import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight } from "lucide-react";
import { galleryScreenHeading, galleryScreenSubtext, images } from "@/data";

function GalleryScreen({ onNext }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isCollecting, setIsCollecting] = useState(true);

    const collectingImages =
        images.length > 12
            ? images.slice(0, 12)
            : images;

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsCollecting(false);
        }, collectingImages.length * 80 + 1000);

        return () => clearTimeout(timer);
    }, []);

    const handleNext = () => {
        if (currentIndex === images.length - 1) {
            onNext();
        } else {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    return (
        <motion.div
            className="flex flex-col items-center w-full z-10 relative h-full py-4 will-change-transform"
            initial={{
                opacity: 0,
                y: 30,
                scale: 0.95
            }}
            animate={{
                opacity: 1,
                y: 0,
                scale: 1
            }}
            exit={{
                opacity: 0,
                y: -30,
                scale: 1.05,
            }}
            transition={{ duration: 0.8 }}
        >
            {/* Heading */}
            <motion.div
                layout
                className="bg-linear-to-tr from-white/5 via-white/10 to-[#E5C195]/15 backdrop-blur-xl rounded-[2.5rem] p-5 md:p-7 max-w-lg w-full relative overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,.45)]">

                <h2 className="text-4xl md:text-5xl font-script font-semibold text-pink-200 leading-tight drop-shadow-md text-center mb-2">
                    {galleryScreenHeading}
                </h2>

                <p className="text-sm md:text-base text-blue-100 font-medium text-center">
                    {galleryScreenSubtext}
                </p>

            </motion.div>

            {/* Gallery */}
            <div className="relative w-62.5 h-77.5 md:w-70 md:h-92.5 mt-8">

                <AnimatePresence mode="wait">

                    {isCollecting ? (
                        <motion.div
                            key="collecting"
                            className="absolute inset-0 flex flex-col items-cente will-change-transform"
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >

                            {/* collecting text */}
                            <div className=" flex items-center justify-center">
                                <motion.p
                                    layout
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="text-blue-100 text-base md:text-lg font-medium text-center"
                                >
                                    Collecting some precious memories... 💖
                                </motion.p>
                            </div>

                            {[...collectingImages].reverse().map((img, index) => (
                                <motion.div
                                    layout
                                    key={index}
                                    className="absolute inset-0 blur-[1px] will-change-transform"
                                    initial={{
                                        x:
                                            index % 4 === 0
                                                ? -400
                                                : index % 4 === 1
                                                    ? 400
                                                    : 0,
                                        y:
                                            index % 4 === 2
                                                ? -400
                                                : index % 4 === 3
                                                    ? 400
                                                    : 0,
                                        rotate:
                                            index % 2 === 0
                                                ? -15 - (index % 3) * 5
                                                : 15 + (index % 3) * 5,
                                        scale: 0,
                                        opacity: 0,
                                    }}
                                    animate={{
                                        x: 0,
                                        y: 50,
                                        rotate: index % 2 === 0 ? -4 : 4,
                                        scale: 0.5,
                                        opacity: 0.4,
                                    }}
                                    transition={{
                                        delay: index * 0.08,
                                        duration: 0.8
                                    }}
                                >
                                    <div className="w-full h-full bg-[#FFF8F0] rounded-4xl p-3 shadow-lg">
                                        <div className="w-full h-full rounded-3xl overflow-hidden flex items-center justify-center">
                                            <img
                                                src={img}
                                                className="max-w-full max-h-full object-contain rounded-3xl opacity-70"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                        </motion.div>
                    ) : (
                        <motion.div
                            key="gallery"
                            className="absolute inset-0 will-change-transform"
                            initial={{ scale: 0.6, filter: "blur(1px)" }}
                            animate={{ scale: 1, filter: "blur(0px)" }}
                        >

                            {currentIndex < images.length - 2 && (
                                <div className="absolute inset-0 scale-[0.88] translate-y-8 -rotate-6 opacity-30">
                                    <div className="w-full h-full bg-[#FFF8F0] rounded-4xl shadow-lg" />
                                </div>
                            )}

                            {currentIndex < images.length - 1 && (
                                <div className="absolute inset-0 scale-[0.94] translate-y-4 rotate-4 opacity-60">
                                    <div className="w-full h-full bg-[#FFF8F0] rounded-4xl shadow-lg" />
                                </div>
                            )}

                            <AnimatePresence mode="popLayout">

                                <motion.div
                                    key={currentIndex}
                                    className="absolute inset-0 will-change-transform"
                                    initial={{
                                        opacity: 0,
                                        scale: 0.92,
                                        y: 20
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        y: 0,
                                        rotate:
                                            currentIndex % 2 === 0
                                                ? -1.5
                                                : 1.5
                                    }}
                                    exit={{
                                        opacity: 0,
                                        x: 200,
                                        scale: 0.6,
                                        rotate: 8,
                                        transition: {
                                            duration: 0.4
                                        }
                                    }}
                                >
                                    <div className="w-full h-full bg-[#FFF8F0] rounded-4xl p-4 shadow-[0_20px_40px_rgba(0,0,0,.3)] border border-white">
                                        <div className="w-full h-[88%] flex items-center justify-center overflow-hidden">
                                            <img
                                                src={images[currentIndex]}
                                                alt=""
                                                className="max-w-full max-h-full object-contain rounded-3xl"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {!isCollecting && (
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{ duration: 0.8 }}
                        className="mt-10 flex flex-col items-center h-24"
                    >

                        <p className="text-white/80 font-medium tracking-wider mb-4 text-sm md:text-base">
                            {currentIndex + 1} / {images.length}
                        </p>

                        <motion.button
                            onClick={handleNext}
                            className="px-8 py-4 bg-linear-to-r from-pink-400 to-pink-500 hover:from-pink-300 hover:to-pink-400 text-white rounded-2xl font-semibold md:text-lg shadow-[0_5px_20px_rgba(244,114,182,0.4)] transition-all flex items-center gap-2 will-change-transform"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            {currentIndex === images.length - 1 ? (
                                <>
                                    Continue
                                    <MoveRight className="w-5 h-5" />
                                </>
                            ) : (
                                <>
                                    Next Memory
                                    <MoveRight className="w-5 h-5" />
                                </>
                            )}
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default GalleryScreen;