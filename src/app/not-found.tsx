"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center text-center px-6">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/4 -left-1/4 w-[40rem] h-[40rem] bg-navy-800 rounded-full mix-blend-screen filter blur-[80px] opacity-50"></div>
      <div className="absolute bottom-1/4 -right-1/4 w-[40rem] h-[40rem] bg-gold-900 rounded-full mix-blend-screen filter blur-[80px] opacity-30"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <h1 className="text-8xl md:text-9xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-gold-300 to-gold-600 mb-6 drop-shadow-lg">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Halaman Tidak Ditemukan.
        </h2>
        <p className="text-navy-300 max-w-md mx-auto mb-10 text-lg">
          Maaf, halaman yang Anda tuju mungkin telah dipindahkan atau tidak pernah ada. Mari kembali ke Ekosistem Yura.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-gold-500 text-gold-400 rounded-full font-bold hover:bg-gold-500 hover:text-navy-950 transition-all duration-300 group shadow-[0_0_20px_rgba(197,142,39,0.2)] hover:shadow-[0_0_30px_rgba(197,142,39,0.5)] hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Home
        </Link>
      </motion.div>
    </div>
  );
}
