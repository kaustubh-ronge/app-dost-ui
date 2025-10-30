'use client';
import { motion } from 'framer-motion';
import { techData } from '@/data/HomePage/techData';

export default function TechSection() {
  const { title, description, technologies } = techData;

  return (
    <section className="py-20 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-20 bg-linear-to-r from-transparent via-cyan-400 to-transparent"></div>
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Technologies</span>
            <div className="h-px w-20 bg-linear-to-r from-transparent via-blue-400 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05, type: "spring" }}
              whileHover={{ 
                scale: 1.2,
                rotate: 5,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group text-center p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <div className="text-4xl mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                {tech.icon}
              </div>
              <div className="font-semibold text-slate-200 text-sm group-hover:text-cyan-400 transition-colors duration-300">
                {tech.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}