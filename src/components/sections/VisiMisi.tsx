"use client";

import { motion } from "framer-motion";
import { Lightbulb, Utensils, RefreshCw, ArrowRightLeft } from "lucide-react";

export default function VisiMisi() {
  const misi = [
    {
      title: "Inovasi Teknologi",
      desc: "Menghadirkan solusi IT terdepan melalui Yuranet.",
      icon: <Lightbulb className="w-8 h-8" />,
    },
    {
      title: "Kualitas Kuliner",
      desc: "Menyajikan cita rasa otentik lewat Risol Mayo Bijul & Dapur Buna.",
      icon: <Utensils className="w-8 h-8" />,
    },
    {
      title: "Sinergi Ekosistem",
      desc: "Mengintegrasikan seluruh unit untuk saling mendukung dan berkembang.",
      icon: <RefreshCw className="w-8 h-8" />,
    },
  ];

  return (
    <section id="visimisi" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gold-900/10 rounded-full mix-blend-screen filter blur-[80px]"></div>
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-navy-800/50 rounded-full mix-blend-screen filter blur-[80px]"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* VISI */}
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-gold-500 uppercase tracking-widest mb-4">Visi Kami</h2>
            <p className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gradient-gold leading-relaxed">
              "Menjadi ekosistem bisnis keluarga yang inovatif dan terintegrasi, menciptakan nilai tambah melalui kolaborasi teknologi dan kreativitas kuliner."
            </p>
          </motion.div>
        </div>

        {/* MISI */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Misi <span className="text-gradient-gold">Kami</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-gold-300 to-gold-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {misi.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ y: -10 }}
                className="glass-card p-8 rounded-3xl group glass-card-hover text-center"
              >
                <div className="w-16 h-16 mx-auto bg-navy-900/50 rounded-2xl flex items-center justify-center text-gold-400 mb-6 group-hover:scale-110 group-hover:text-gold-300 transition-all duration-300 border border-gold-500/20">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-navy-200 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ECOSYSTEM DIAGRAM */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Alur <span className="text-gradient-gold">Ekosistem</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-gold-300 to-gold-600 mx-auto rounded-full mb-6"></div>
            <p className="text-navy-300 max-w-2xl mx-auto">Visualisasi sinergi antar unit bisnis YURA Group.</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto glass-card rounded-3xl p-8 relative"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              
              {/* IT Unit */}
              <div className="flex flex-col items-center bg-navy-900/80 p-6 rounded-2xl border border-gold-500/30 w-48 text-center shadow-[0_0_20px_rgba(197,142,39,0.1)]">
                <div className="text-gold-400 font-bold text-lg mb-1">Yuranet</div>
                <div className="text-navy-300 text-xs uppercase tracking-wide">IT & Tech Support</div>
              </div>

              {/* Connections */}
              <div className="hidden md:flex flex-1 items-center justify-center text-gold-500/50">
                <ArrowRightLeft className="w-8 h-8 animate-pulse" />
              </div>
              <div className="flex md:hidden items-center justify-center text-gold-500/50 py-2">
                <ArrowRightLeft className="w-6 h-6 rotate-90 animate-pulse" />
              </div>

              {/* Holding Center */}
              <div className="flex flex-col items-center bg-gradient-to-br from-gold-600 to-gold-800 p-8 rounded-full border-4 border-navy-950 w-40 h-40 justify-center text-center shadow-[0_0_30px_rgba(197,142,39,0.4)] z-20">
                <div className="text-white font-serif font-bold text-xl leading-tight">YURA<br/>Holding</div>
              </div>

              {/* Connections */}
              <div className="hidden md:flex flex-1 items-center justify-center text-gold-500/50">
                <ArrowRightLeft className="w-8 h-8 animate-pulse" />
              </div>
              <div className="flex md:hidden items-center justify-center text-gold-500/50 py-2">
                <ArrowRightLeft className="w-6 h-6 rotate-90 animate-pulse" />
              </div>

              {/* Culinary Unit */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col items-center bg-navy-900/80 p-4 rounded-2xl border border-gold-500/30 w-48 text-center">
                  <div className="text-gold-400 font-bold text-md mb-1">Dapur Buna</div>
                  <div className="text-navy-300 text-[10px] uppercase tracking-wide">Catering & Food</div>
                </div>
                <div className="flex flex-col items-center bg-navy-900/80 p-4 rounded-2xl border border-gold-500/30 w-48 text-center">
                  <div className="text-gold-400 font-bold text-md mb-1">Risol Mayo Bijul</div>
                  <div className="text-navy-300 text-[10px] uppercase tracking-wide">Snack & Franchise</div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
