'use client';
import { motion } from 'framer-motion';
import { sectorsData } from '@/data/AboutPage/sectorsData';
import { CheckCircle } from '@/lib/icons';

export default function SectorsSection() {
  const { title, description, sectors } = sectorsData;

  return (
    <section className="py-20 bg-gradient-to-br from-white via-slate-50 to-cyan-50/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
            <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Our Sectors</span>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/60 group-hover:border-cyan-200/70 transition-all duration-500 shadow-xl shadow-slate-200/30 group-hover:shadow-2xl group-hover:shadow-cyan-200/20 overflow-hidden">
                <div className={`h-3 bg-gradient-to-r ${sector.color} transform group-hover:scale-x-110 transition-transform duration-500`}></div>
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${sector.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-500 shadow-lg`}>
                      <div className="text-white transform group-hover:scale-110 transition-transform duration-300">
                        <sector.icon className="h-7 w-7" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 group-hover:text-cyan-600 transition-colors duration-300">
                      {sector.title}
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {sector.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.15 + idx * 0.1 }}
                        className="flex items-start gap-4 text-slate-700 group-hover:text-slate-800 transition-colors duration-300"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-lg leading-relaxed">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}