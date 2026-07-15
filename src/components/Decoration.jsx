import { motion } from "framer-motion";
import { memo } from "react";

const Decoration = ({ isDecorated }) => {
  const createThreadPath = (length) => {
    return `M 50 0 C 47 ${length * 0.3}, 53 ${length * 0.7}, 50 ${length}`;
  };

  const HangingDeco = ({ type, left, delay, length, scale = 1, cls = "flex will-change-transform" }) => {
    const totalHeight = length + 80;

    return (
      <motion.div
        className={`absolute top-0 flex-col items-center z-0 ${cls}`}
        style={{ left, transformOrigin: 'top center' }}
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="100" height={totalHeight} viewBox={`0 0 100 ${totalHeight}`} className="overflow-visible drop-shadow-xl">
          <defs>
            <linearGradient id="brightGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3D5B0" />
              <stop offset="50%" stopColor="#C28E54" />
              <stop offset="100%" stopColor="#E5C195" />
            </linearGradient>
          </defs>

          <path d={createThreadPath(length)} fill="none" stroke="#D4AF37" strokeWidth="1.2" opacity="0.3" />

          <g transform={`translate(50, ${length}) scale(${scale})`}>
            {type === 'moon' ? (
              <path d="M 0 0 A 25 25 0 1 1 -20 45 A 30 30 0 1 0 0 0 Z" fill="url(#brightGold)" transform="scale(-1,1)" />
            ) : (
              <path d="M 0 0 L 7 20 L 28 20 L 11 32 L 17 52 L 0 40 L -17 52 L -11 32 L -28 20 L -7 20 Z" fill="url(#brightGold)" />
            )}
          </g>
        </svg>
      </motion.div>
    );
  };

  const CuteBalloon = ({ delay, className, colorType = "gold" }) => {
    const isBlack = colorType === "black";

    return (
      <motion.svg
        viewBox="0 0 100 140"
        className={`w-20 h-28 md:w-24 md:h-32 drop-shadow-2xl ${className}`}
        animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
        style={{ originY: 1 }}
      >
        <defs>
          <radialGradient id="goldBalloon" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E5C195" />
            <stop offset="50%" stopColor="#A4743E" />
            <stop offset="100%" stopColor="#7D5129" />
          </radialGradient>
          <radialGradient id="blackBalloon" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#6B7280" />
            <stop offset="40%" stopColor="#1F2937" />
            <stop offset="100%" stopColor="#030712" />
          </radialGradient>
        </defs>

        <ellipse cx="50" cy="60" rx="45" ry="55" fill={isBlack ? "url(#blackBalloon)" : "url(#goldBalloon)"} />
        <path d="M45 115 L55 115 L50 125 Z" fill={isBlack ? "#4B5563" : "#ca8a04"} />
        <path d="M50 125 Q40 140 50 150" stroke={isBlack ? "#9CA3AF" : "#fde047"} strokeWidth="1" fill="none" opacity="0.7" />

        {/* Soft reflection to make it shiny */}
        <ellipse cx="30" cy="35" rx="14" ry="10" fill="rgba(255,255,255,0.3)" transform="rotate(-30 30 35)" filter="blur(2px)" />
        <ellipse cx="35" cy="45" rx="6" ry="6" fill="rgba(255,255,255,0.2)" filter="blur(3px)" />
      </motion.svg>
    );
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Top Hanging Decorations - Animated down */}
      <motion.div
        className="absolute inset-0"
        initial={{ y: -200, opacity: 0 }}
        animate={isDecorated ? { y: 0, opacity: 1 } : { y: -200, opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <HangingDeco type="moon" left="1%" delay={0} length={60} scale={1.2} />
        <HangingDeco type="star" left="10%" delay={1.5} length={50} scale={0.65} cls="hidden sm:flex" />
        <HangingDeco type="star" left="20%" delay={1.5} length={50} scale={0.65} />
        <HangingDeco type="star" left="30%" delay={2.1} length={60} scale={0.7} cls="hidden md:flex" />
        <HangingDeco type="star" left="40%" delay={0.8} length={35} scale={0.5} />
        <HangingDeco type="star" left="50%" delay={1.2} length={45} scale={0.6} cls="hidden md:flex" />
        <HangingDeco type="star" left="60%" delay={2.2} length={65} scale={0.75} />
        <HangingDeco type="star" left="70%" delay={2.5} length={30} scale={0.45} cls="hidden sm:flex" />
        <HangingDeco type="star" left="90%" delay={2.2} length={50} scale={0.6} cls="hidden md:flex" />
        <HangingDeco type="moon" left="80%" delay={0} length={45} scale={0.6} />
      </motion.div>

      {/* Floor Balloons - Animated up with alternating colors */}
      <motion.div
        className="absolute w-full -bottom-12 flex justify-center"
        initial={{ y: 200, opacity: 0 }}
        animate={isDecorated ? { y: 0, opacity: 1 } : { y: 200, opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
      >
        <CuteBalloon delay={0} colorType="gold" className="mt-2 -mr-4" />
        <CuteBalloon delay={1.5} colorType="black" className="-mr-4" />
        <CuteBalloon delay={3} colorType="gold" className="mt-2 -mr-2" />
        <CuteBalloon delay={0} colorType="black" className="mt-4 -mr-4" />
        <CuteBalloon delay={1.5} colorType="gold" className="mt-4 -mr-4" />
        <CuteBalloon delay={3} colorType="black" className="mt-5 -mr-4" />

        <CuteBalloon delay={1.8} colorType="gold" className="hidden sm:block -ml-4" />
        <CuteBalloon delay={0.2} colorType="black" className="hidden sm:block -ml-4" />

        <CuteBalloon delay={2.1} colorType="gold" className="hidden md:block -ml-4" />
        <CuteBalloon delay={3.0} colorType="black" className="hidden md:block -ml-4" />

        <CuteBalloon delay={0.8} colorType="gold" className="hidden lg:block -ml-4" />
        <CuteBalloon delay={2.5} colorType="black" className="hidden lg:block -ml-4" />
        <CuteBalloon delay={1.5} colorType="gold" className="hidden lg:block -ml-4" />
        <CuteBalloon delay={2.8} colorType="black" className="hidden lg:block -ml-4" />

        <CuteBalloon delay={0.9} colorType="gold" className="hidden xl:block -ml-4" />
        <CuteBalloon delay={0.5} colorType="black" className="hidden xl:block -ml-4" />
        <CuteBalloon delay={1.9} colorType="gold" className="hidden xl:block -ml-4" />
        <CuteBalloon delay={2.2} colorType="black" className="hidden xl:block -ml-4" />

        <CuteBalloon delay={1.2} colorType="gold" className="hidden 2xl:block -ml-4" />
        <CuteBalloon delay={2.5} colorType="black" className="hidden 2xl:block -ml-4" />
        <CuteBalloon delay={0.6} colorType="gold" className="hidden 2xl:block -ml-4" />
        <CuteBalloon delay={2.0} colorType="black" className="hidden 2xl:block -ml-4" />
        <CuteBalloon delay={1.6} colorType="gold" className="hidden 2xl:block -ml-4" />
        <CuteBalloon delay={0.5} colorType="black" className="hidden 2xl:block -ml-4" />
      </motion.div>
    </div>
  )
}

export default memo(Decoration);