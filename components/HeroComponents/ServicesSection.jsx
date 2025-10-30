'use client';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { servicesData } from '@/data/HomePage/servicesData';

export default function ServicesSection() {
  const { title, description, services } = servicesData;

  return (
    <section className="py-20 bg-linear-to-br from-white via-slate-50 to-cyan-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-16 bg-linear-to-r from-transparent via-green-500 to-transparent"></div>
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <div className="h-px w-16 bg-linear-to-r from-transparent via-emerald-500 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: 90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.4 }
              }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-linear-to-br from-green-500/5 to-emerald-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/60 group-hover:border-green-200/80 transition-all duration-500 shadow-lg shadow-slate-200/30 group-hover:shadow-xl group-hover:shadow-green-200/20 h-full flex flex-col">
                <div className={`h-16 w-16 rounded-2xl bg-linear-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <div className="text-white transform group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-green-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <ul className="space-y-3 grow">
                  {service.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + idx * 0.1 }}
                      className="flex items-center gap-3 text-slate-600 text-sm group-hover:text-slate-700 transition-colors duration-300"
                    >
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}