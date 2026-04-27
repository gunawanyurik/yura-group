"use client";

import { motion } from "framer-motion";
import { journeyTimeline } from "@/data/content";

export default function JourneyTimeline() {
  return (
    <section id="journey" className="py-24 bg-navy-50 dark:bg-navy-950 transition-colors duration-500">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-950 dark:text-white mb-4">Cerita & Perjalanan Kami</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full mb-6"></div>
          <p className="text-navy-600 dark:text-navy-200 max-w-2xl mx-auto">
            Sebuah rekam jejak pertumbuhan, pencapaian, dan evolusi berkelanjutan dari keluarga besar YURA.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-navy-200 dark:bg-navy-800 md:-translate-x-1/2 rounded-full transition-colors duration-500"></div>

          <div className="space-y-12">
            {journeyTimeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-gold-500 border-4 border-navy-50 md:-translate-x-1/2 mt-1 z-10 shadow-lg"></div>
                  
                  {/* Content Box */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? "md:pl-12" : "md:pr-12 text-left md:text-right"}`}>
                    <div className="bg-white dark:bg-navy-900 p-8 rounded-3xl shadow-sm border border-navy-100 dark:border-gold-500/20 hover:border-gold-300 dark:hover:border-gold-500/50 hover:shadow-md transition-all duration-300">
                      <span className="text-gold-600 font-bold text-xl mb-2 block">{item.year}</span>
                      <h3 className="text-2xl font-bold text-navy-950 dark:text-white mb-3 transition-colors">{item.title}</h3>
                      <p className="text-navy-600 dark:text-navy-200 leading-relaxed transition-colors">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
