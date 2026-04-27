"use client";

import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

interface StatsCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  title: string;
  delay?: number;
}

export default function StatsCounter({ end, suffix = "", prefix = "", title, delay = 0 }: StatsCounterProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center justify-center p-6 glass-card rounded-2xl border-gold-500/20"
    >
      <div className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-2 drop-shadow-sm">
        {prefix}
        {inView ? <CountUp end={end} duration={2.5} separator="," /> : "0"}
        {suffix}
      </div>
      <div className="text-sm md:text-base text-navy-600 dark:text-navy-200 font-medium tracking-wide uppercase transition-colors">
        {title}
      </div>
    </motion.div>
  );
}
