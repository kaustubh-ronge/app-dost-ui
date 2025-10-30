'use client';
import { motion } from 'framer-motion';
import { whyChooseData } from '@/data/HomePage/whyChooseData';

export default function WhyChooseSection() {
  const { title, features } = whyChooseData;
  
  return (
    <section className="py-20 bg-linear-to-br from-white via-slate-50 to-blue-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-16 bg-linear-to-r from-transparent via-cyan-500 to-transparent"></div>
            <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <div className="h-px w-16 bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: 90 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.4 }
              }}
              className="group relative text-center p-8"
            >
              <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl transform group-hover:scale-105 transition-all duration-500"></div>
              <div className="relative">
                <div className="h-20 w-20 rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-6 group-hover:from-cyan-600 group-hover:to-blue-700 transition-all duration-500 shadow-lg shadow-cyan-500/25">
                  <div className="text-white transform group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-10 w-10" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-cyan-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}