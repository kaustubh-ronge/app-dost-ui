'use client';
import { motion } from 'framer-motion';
import { processData } from '@/data/HomePage/processData';

export default function ProcessSection() {
  const { title, description, steps } = processData;
  
  return (
    <section className="py-20 bg-linear-to-br from-orange-50/40 via-amber-50/20 to-yellow-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-20 bg-linear-to-r from-transparent via-orange-500 to-transparent"></div>
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Our Process</span>
            <div className="h-px w-20 bg-linear-to-r from-transparent via-amber-500 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((process, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Connection Lines */}
              {index < 3 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                  className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-linear-to-r from-orange-400 to-amber-400 transform -translate-y-1/2 z-0"
                />
              )}
              
              <div className="absolute inset-0 bg-linear-to-br from-orange-500/5 to-amber-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/60 group-hover:border-orange-200/80 transition-all duration-500 shadow-xl shadow-slate-200/30 group-hover:shadow-2xl group-hover:shadow-orange-200/30 h-full">
                <div className={`text-4xl font-black bg-linear-to-r ${process.color} bg-clip-text text-transparent mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                  {process.step}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-6 group-hover:text-orange-600 transition-colors duration-300">
                  {process.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {process.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}