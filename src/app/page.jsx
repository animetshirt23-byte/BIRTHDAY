"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Background from '@/components/Background';
import Loader from '@/components/screens/Loader';
import WelcomeScreen from '@/components/screens/WelcomeScreen';
import Decoration from '@/components/Decoration';
import AgeCounterScreen from '@/components/screens/AgeCounterScreen';
import ThingsScreen from '@/components/screens/ThingsScreen';
import BalloonScreen from '@/components/screens/BalloonScreen';
import GalleryScreen from '@/components/screens/GalleryScreen';
import CakeScreen from '@/components/screens/CakeScreen';
import LetterScreen from '@/components/screens/LetterScreen';
import EndingScreen from '@/components/screens/EndingScreen';
import Music from '@/components/Music';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [isDecorated, setIsDecorated] = useState(false);
  const [musicOn, setMusicOn] = useState(false)

  const screens = [
    <Loader key="loader" onNext={() => setCurrentScreen(1)} />,
    <WelcomeScreen key="welcome" onNext={() => {
      setMusicOn(true);
      setCurrentScreen(2)
    }
    } isDecorated={isDecorated} setIsDecorated={setIsDecorated} />,
    <AgeCounterScreen key="coutner" onNext={() => setCurrentScreen(3)} />,
    <ThingsScreen key="reasons" onNext={() => setCurrentScreen(4)} />,
    <BalloonScreen key="balloon" onNext={() => setCurrentScreen(5)} />,
    <GalleryScreen key="gallery" onNext={() => setCurrentScreen(6)} />,
    <CakeScreen key="cake" onNext={() => setCurrentScreen(7)} />,
    <LetterScreen key="letter" onNext={() => setCurrentScreen(8)} />,
    <EndingScreen key="end" onRestart={() => setCurrentScreen(0)} />
  ];

  return (
    <>
      <div className="min-h-screen text-white overflow-hidden relative">

        {musicOn && <Music shouldPlay={musicOn} />}

        <Background />
        <Decoration isDecorated={isDecorated} />

        <div className="px-5 py-10 flex items-center min-h-screen justify-center">
          <AnimatePresence mode="wait">
            {screens[currentScreen]}
          </AnimatePresence>
        </div>


        {/* Watermark */}
        {/* <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
          }}
          className="fixed bottom-4 right-4 text-sm text-white/50 pointer-events-none z-50">
          anujbuilds.in
        </motion.div> */}
      </div>
    </>
  );
}