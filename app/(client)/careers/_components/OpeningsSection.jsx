'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Search, Bell } from 'lucide-react';
import { openingsData } from '@/data/CareerPage/openingsData';

export default function OpeningsSection() {
  const { title, noOpenings } = openingsData;

  return (
    <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            {title}
          </motion.h2>
        </div>

        {/* No Openings Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-3xl p-6 md:p-12 border border-gray-200 shadow-lg text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-purple-500"></div>

            {/* Icon */}
            <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
              <div className="text-2xl md:text-4xl">{noOpenings.icon}</div>
            </div>

            {/* Content */}
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4">{noOpenings.title}</h3>
            <p className="text-gray-600 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
              {noOpenings.description}
            </p>

            {/* Search Bar - Stacked on mobile */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for roles..."
                  className="w-full pl-10 md:pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 text-sm md:text-base"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 md:px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm md:text-base">
                <Bell className="h-4 w-4" />
                Notify Me
              </Button>
            </div>

            {/* CTA Button */}
            <Button className="bg-gray-900 hover:bg-gray-800 text-white px-8 md:px-8 py-3 md:py-4 rounded-xl md:font-semibold text-xs md:text-lg w-full sm:w-auto">
              {noOpenings.cta}
              <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
            </Button>
          </div>
        </motion.div>

        {/* Future Roles Preview - Stacked on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-6">COMING SOON</p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-6">
            {['Frontend Developer', 'UX Designer', 'DevOps Engineer', 'Product Manager'].map((role) => (
              <div key={role} className="bg-white/80 backdrop-blur-sm rounded-xl px-3 py-2 border border-gray-200 text-gray-700 text-xs md:text-sm font-medium">
                {role}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}