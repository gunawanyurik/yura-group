"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Particles from "@/components/ui/Particles";

export default function HeroSection() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 1000], [0, 150]);
  const yBlob = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-navy-950">
      {/* Animated gradient mesh */}
      <motion.div style={{ y: yBlob }} className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-1/4 w-[50rem] h-[50rem] bg-navy-800 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-gradient-mesh"></div>
        <div className="absolute top-1/3 -right-1/4 w-[60rem] h-[60rem] bg-gold-900 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-gradient-mesh" style={{ animationDelay: '2s' }}></div>
      </motion.div>

      {/* Floating Gold Dust */}
      <Particles />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ y: yText }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tight mb-6 drop-shadow-xl">
            Satu Visi, <br className="hidden md:block" />
            <span className="text-gradient-gold animate-glow">Banyak Peluang</span>, <br className="hidden md:block" />
            Satu Sistem.
          </h1>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ y: yText }}
          className="text-lg md:text-xl text-navy-200 max-w-2xl mx-auto mb-12 text-balance leading-relaxed font-sans"
        >
          Sebuah Ekosistem Bisnis Keluarga yang menyatukan batas terdepan teknologi dengan sentuhan kehangatan kuliner yang luar biasa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            href="#ecosystem"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-navy-950 rounded-full font-bold hover:shadow-[0_0_30px_rgba(197,142,39,0.6)] hover:scale-105 transition-all duration-500 group relative overflow-hidden"
          >
            <span className="relative z-10">Jelajahi Ekosistem Kami</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
