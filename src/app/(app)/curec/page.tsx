'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CURECPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="min-h-screen pt-8 pb-20 bg-gradient-to-br from-brand-50 to-white dark:from-gray-950 dark:to-gray-900">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            CUREC
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Join our community of exceptional partners and contributors
          </motion.p>
        </motion.div>

        {/* Options Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Option 1: Be Our Supplier */}
          <motion.div
            className="group relative h-full"
            variants={itemVariants}
            whileHover={{ y: -8 }}
          >
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
              {/* Placeholder for user's image */}
              <div className="w-full h-72 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden relative">
                <Image
                  src="/images/curec/supplier-preview.png"
                  alt="Be Our Supplier"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    Be Our Supplier
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Join our network of reliable suppliers and expand your business reach.
                  </p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 group/btn">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Option 2: Interested in VIP */}
          <motion.div
            className="group relative h-full"
            variants={itemVariants}
            whileHover={{ y: -8 }}
          >
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
              {/* Placeholder for user's image */}
              <div className="w-full h-72 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center overflow-hidden relative">
                <Image
                  src="/images/curec/vip-preview.png"
                  alt="Interested in VIP"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    Interested in VIP?
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Unlock exclusive benefits and unlimited Surg-E with our VIP program.
                  </p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all duration-300 group/btn">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Carousel Section */}
        <motion.div
          className="mt-32 mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            Showcase CUREC
          </h2>

          {/* Scrolling Gallery - infinite loop effect */}
          <div className="relative overflow-hidden h-48 md:h-64">
            <motion.div
              className="flex gap-6"
              animate={{ x: scrollY * 0.3 }}
              transition={{ type: 'spring', stiffness: 100, damping: 30 }}
            >
              {/* Duplicate images for infinite scroll effect */}
              {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-64 h-48 md:h-64 rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center group cursor-pointer"
                >
                  <div className="text-center text-gray-600 dark:text-gray-300 group-hover:scale-105 transition-transform duration-300">
                    <p className="text-sm opacity-80">Upload CUREC photo #{item}</p>
                    <p className="text-xs opacity-60 mt-2">Photo placeholder</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Gradient overlays for smooth edge effect */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-gray-900 via-white/0 dark:via-gray-900/0 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-gray-900 via-white/0 dark:via-gray-900/0 to-transparent z-10" />
          </div>

          <p className="text-center text-gray-600 dark:text-gray-300 mt-8 text-sm">
            📷 Scroll to see more CUREC photos
          </p>
        </motion.div>
      </section>
    </div>
  );
}
