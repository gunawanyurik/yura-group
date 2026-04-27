"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10"></div>; // Placeholder to avoid layout shift
  }

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative p-2 rounded-full bg-navy-100 dark:bg-navy-800 text-navy-900 dark:text-gold-500 hover:bg-gold-100 dark:hover:bg-navy-700 transition-colors shadow-sm"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6 flex items-center justify-center">
        <motion.div
          initial={false}
          animate={{ scale: resolvedTheme === "dark" ? 1 : 0, rotate: resolvedTheme === "dark" ? 0 : -90, opacity: resolvedTheme === "dark" ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute"
        >
          <Moon className="w-5 h-5" />
        </motion.div>
        
        <motion.div
          initial={false}
          animate={{ scale: resolvedTheme === "light" ? 1 : 0, rotate: resolvedTheme === "light" ? 0 : 90, opacity: resolvedTheme === "light" ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute"
        >
          <Sun className="w-5 h-5 text-gold-600" />
        </motion.div>
      </div>
    </button>
  );
}
