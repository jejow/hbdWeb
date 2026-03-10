import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Heart, Sparkles, Gift, PartyPopper } from 'lucide-react';
import { BlurText } from './components/BlurText';

function App() {
  return (
    <div className="relative min-h-screen bg-black font-body select-none">
      {/* 2. Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero_bg.jpeg"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/5 z-0 pointer-events-none" />

      {/* 7. Z-Index Layering Wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* 4. Navbar */}
        <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 flex items-center justify-between pointer-events-auto">
          {/* Logo */}
          <div className="h-12 px-5 rounded-full overflow-hidden bg-white/10 flex items-center justify-center gap-2 font-heading italic text-white text-xl">
            <Heart className="h-4 w-4 fill-pink-400 text-pink-400" />
            For Della
          </div>

          {/* Center Links & CTA (desktop only) */}
          <div className="hidden lg:flex liquid-glass rounded-full items-center p-1.5 pl-3 space-x-2">
            {['Kenangan', 'Doa', 'Galeri', 'Perayaan'].map((link) => (
              <a key={link} href="#" className="px-3 py-2 text-sm font-medium text-foreground/90 font-body hover:text-white transition-colors">
                {link}
              </a>
            ))}
            <button className="bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium font-body flex items-center gap-1.5 hover:bg-white/90 transition-colors ml-2">
              <Gift className="h-4 w-4" />
              Klaim Hadiah
            </button>
          </div>

          {/* Mobile spacer or menu placeholder could go here on right */}
          <div className="lg:hidden w-12 h-12"></div>
        </nav>

        {/* 5. Hero Content */}
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-24 pb-8 pointer-events-auto mt-16 md:mt-0">

          {/* a) Badge */}
          <div className="liquid-glass rounded-full px-1 py-1 flex items-center mb-2">
            <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Terpaksa
            </span>
            <span className="text-sm text-foreground/90 pl-3 pr-3 font-body">
              Karena gak ada lagi yang mau bikin, ya udah aku aja
            </span>
          </div>

          {/* b) Heading */}
          <BlurText
            text="Happy Birthday, Della!"
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] max-w-2xl justify-center tracking-[-4px]"
            delay={100}
            animateBy="words"
            direction="bottom"
          />

          {/* c) Subheading */}
          <motion.p
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-1 text-sm md:text-base text-white max-w-2xl font-body font-light leading-relaxed"
          >
            Del, nambah umur lagi aja kamu. Makin tua, makin keriput, tapi ya gimana... tetep aja kamu sahabat paling the best lah. Gak bakal nemu yang se-hewan kamu. Selamat makin tua, jangan lupa traktir yah.
          </motion.p>

          {/* d) CTA Buttons */}
          <motion.div
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex items-center gap-6 mt-4"
          >
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-foreground font-body flex items-center gap-2 hover:scale-105 transition-transform">
              <PartyPopper className="h-5 w-5" />
              Tiup Lilin (Awas Iler)
            </button>
            <button className="flex items-center gap-2 text-sm font-medium text-white font-body hover:opacity-80 transition-opacity">
              <Heart className="h-4 w-4 fill-current" />
              Coba Pencet
            </button>
          </motion.div>
        </main>

        {/* 6. Dedication Bar */}
        <div className="flex flex-col items-center gap-4 pb-8 pointer-events-auto">
          <div className="liquid-glass rounded-full px-3.5 py-1.5 text-xs font-medium text-white font-body flex items-center gap-2">
            <Heart className="h-3 w-3 fill-pink-400 text-pink-400" />
            Dipaksa bikin sama rasa bersalah
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-2xl md:text-3xl font-heading italic text-white tracking-tight">
              Ardhian Junior Caesar
            </span>
            <span className="text-xs text-white/60 font-body">
              — sahabatmu yang paling ganteng dan keren
            </span>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

export default App;
