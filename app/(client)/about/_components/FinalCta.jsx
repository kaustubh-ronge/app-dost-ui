'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import { aboutCtaData } from '@/data/AboutPage/aboutCtaData';

export default function FinalCta() {
  const { title, description, ctaPrimary, ctaSecondary } = aboutCtaData;

  return (
    <section className="py-20 bg-linear-to-br from-blue-600 via-purple-600 to-cyan-600 relative overflow-hidden">
      {/* Consistent Animated Background Elements */}
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity }
        }}
        className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-white/10 blur-xl"
      />
      <motion.div
        animate={{ 
          rotate: -360,
          scale: [1.1, 1, 1.1]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 10, repeat: Infinity }
        }}
        className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/10 blur-xl"
      />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl lg:text-6xl font-black text-white mb-8"
          >
            {title}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-blue-100 mb-12 leading-relaxed"
          >
            {description}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Button className="rounded-2xl px-10 py-3.5 bg-white text-blue-600 hover:bg-blue-50 font-semibold text-base shadow-2xl shadow-white/20 hover:shadow-white/30 transition-all duration-500 hover:scale-105 border-0 group">
              {ctaPrimary}
              <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button variant="outline" className="rounded-2xl px-10 py-3.5 border-2 border-white text-black hover:bg-white/10 font-semibold text-base transition-all duration-500 hover:scale-105 group">
              {ctaSecondary}
              <Calendar className="ml-2 h-4 w-4 transform group-hover:scale-110 transition-transform duration-300" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}