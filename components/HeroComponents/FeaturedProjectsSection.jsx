'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLink, ArrowRight, Eye } from 'lucide-react';
import { featuredProjectsData } from '@/data/HomePage/featuredProjectsData';

export default function FeaturedProjectsSection() {
  const { title, description, projects, cta } = featuredProjectsData;

  return (
    <section className="py-20 bg-linear-to-br from-white via-slate-50 to-cyan-50/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-20 bg-linear-to-r from-transparent via-cyan-500 to-transparent"></div>
            <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Featured Work</span>
            <div className="h-px w-20 bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.4 }
              }}
              className="group relative flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-linear-to-br from-cyan-500/5 to-blue-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/60 group-hover:border-cyan-200/80 transition-all duration-500 shadow-xl shadow-slate-200/30 group-hover:shadow-2xl group-hover:shadow-cyan-200/20 overflow-hidden flex flex-col h-full">
                <div className={`h-3 bg-linear-to-r ${project.color} transform group-hover:scale-x-110 transition-transform duration-500`}></div>
                <div className="p-8 flex flex-col grow">
                  <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-cyan-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-cyan-600 font-bold text-lg mb-6">{project.company}</p>
                  <p className="text-slate-600 mb-6 leading-relaxed text-lg grow">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200 group-hover:border-cyan-200 transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                  <Button className="w-full bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 group-hover:shadow-lg group-hover:shadow-cyan-500/25 border-0">
                    <Eye className="mr-3 h-5 w-5" />
                    View Project Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Button className="rounded-2xl px-12 py-4 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-lg shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-500 hover:scale-105 border-0">
            {cta}
            <ArrowRight className="ml-3 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}