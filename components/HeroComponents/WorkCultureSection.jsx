'use client';
import { motion } from 'framer-motion';
import { workCultureData } from '@/data/HomePage/workCultureData';

export default function WorkCultureSection() {
  const { title, description, values } = workCultureData;
  
  return (
    <section className="py-20 bg-linear-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Culture</span>
            <div className="h-px w-12 bg-linear-to-r from-transparent via-purple-500 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ 
                scale: 1.05,
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/60 group-hover:border-blue-200/80 transition-all duration-500 shadow-lg shadow-slate-200/30 group-hover:shadow-xl group-hover:shadow-blue-200/20">
                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}