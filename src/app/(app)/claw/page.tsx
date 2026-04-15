'use client';

import { motion } from 'framer-motion';
import { Users, ArrowRight } from 'lucide-react';

export default function CLAWPage() {
  const topContributors = [
    {
      id: 1,
      name: 'Contributors Name 1',
      title: 'Guild Member',
      placeholder: 'Photo 1',
    },
    {
      id: 2,
      name: 'Contributors Name 2',
      title: 'Guild Member',
      placeholder: 'Photo 2',
    },
    {
      id: 3,
      name: 'Contributors Name 3',
      title: 'Guild Member',
      placeholder: 'Photo 3',
    },
  ];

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

  const contributorVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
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
            CLAW
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Be part of our legendary guild community
          </motion.p>
        </motion.div>

        {/* Join Guild Section */}
        <motion.div
          className="max-w-2xl mx-auto mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="group relative"
            variants={itemVariants}
            whileHover={{ y: -8 }}
          >
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              {/* Placeholder for user's image */}
              <div className="w-full h-96 bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 flex items-center justify-center overflow-hidden relative">
                <div className="text-center text-white">
                  <Users className="w-20 h-20 mx-auto mb-4 opacity-80" />
                  <p className="text-lg opacity-90">Upload your guild photo here</p>
                  <p className="text-sm opacity-70 mt-2">Replace this with your image</p>
                </div>
                {/* Image will be here - see guide below */}
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                  Join Our Guild
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  Become a valued member of CLAW and unlock amazing opportunities, exclusive
                  rewards, and a thriving community of passionate members.
                </p>
                <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-lg font-medium transition-all duration-300 group/btn text-lg">
                  Join Now
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Top Contributors Section */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900 dark:text-white">
            Last Clash Top Contributors
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
            Recognizing our most outstanding guild members
          </p>

          {/* Contributors Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {topContributors.map((contributor, index) => (
              <motion.div
                key={contributor.id}
                className="text-center"
                variants={contributorVariants}
              >
                {/* Photo Placeholder */}
                <div className="mb-6 mx-auto w-48 h-48 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center group hover:shadow-2xl transition-all duration-300">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm opacity-80">
                      Photo {index + 1}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-xs opacity-60 mt-1">
                      {contributor.placeholder}
                    </p>
                  </div>
                  {/* Image will be here - see guide below */}
                </div>

                {/* Contributor Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {contributor.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {contributor.title}
                  </p>

                  {/* Rank Badge */}
                  <motion.div
                    className="mt-4 inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 rounded-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">
                      #{index + 1} Contributor
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Want to see your name and photo here?
          </p>
          <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium transition-all duration-300 group/btn">
            Join the Guild
            <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </section>
    </div>
  );
}
