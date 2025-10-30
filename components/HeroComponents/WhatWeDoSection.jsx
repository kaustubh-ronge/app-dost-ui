'use client';
import { motion } from 'framer-motion';
import { whatWeDoData } from '@/data/HomePage/whatWeDoData';

export default function WhatWeDoSection() {
  const { tag, tagIcon: TagIcon, title, expertise } = whatWeDoData;

  return (
    <section className="py-20 bg-linear-to-br from-purple-50/40 via-white to-blue-50/40">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-linear-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/60 text-purple-700 font-medium mb-6">
            <TagIcon className="h-5 w-5" />
            {tag}
          </div>
          <h2 className="text-5xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {expertise.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.4 }
              }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-pink-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/60 group-hover:border-purple-200/80 transition-all duration-500 shadow-xl shadow-slate-200/30 group-hover:shadow-2xl group-hover:shadow-purple-200/30 h-full">
                <div className={`h-24 w-24 rounded-3xl bg-linear-to-br ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  <div className="text-white transform group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-12 w-12" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-6 group-hover:text-purple-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}