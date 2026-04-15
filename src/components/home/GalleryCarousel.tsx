'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function GalleryCarousel() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-white to-brand-50 dark:from-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
            Explore CUREC & CLAW
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover the incredible moments and achievements from our community
          </p>
        </motion.div>

        {/* Scrolling Gallery - infinite loop effect */}
        <div className="relative overflow-hidden h-56 md:h-72 lg:h-80">
          <motion.div
            className="flex gap-6"
            animate={{ x: scrollY * 0.3 }}
            transition={{ type: 'spring', stiffness: 100, damping: 30 }}
          >
            {/* Duplicate images for infinite scroll effect */}
            {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item, index) => (
              <motion.div
                key={index}
                className="flex-shrink-0 w-72 h-56 md:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center group cursor-pointer hover:shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-center text-gray-600 dark:text-gray-300 group-hover:scale-105 transition-transform duration-300">
                  <p className="text-sm opacity-80">Photo {item}</p>
                  <p className="text-xs opacity-60 mt-2">Your photo here</p>
                </div>
                {/* Image will go here - users can replace with actual images */}
              </motion.div>
            ))}
          </motion.div>

          {/* Gradient overlays for smooth edge effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-gray-900 via-white/0 dark:via-gray-900/0 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-gray-900 via-white/0 dark:via-gray-900/0 to-transparent z-10" />
        </div>

        <p className="text-center text-gray-600 dark:text-gray-400 mt-8 text-sm">
          📷 Scroll down to see more photos
        </p>
      </div>
    </section>
  );
}
