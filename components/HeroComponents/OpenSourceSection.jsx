'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Github, Star, GitFork } from 'lucide-react';
import { openSourceData } from '@/data/HomePage/openSourceData';

export default function OpenSourceSection() {
  const { title, description, projects } = openSourceData;
  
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
            <div className="h-px w-16 bg-linear-to-r from-transparent via-violet-400 to-transparent"></div>
            <span className="text-violet-400 font-semibold text-sm uppercase tracking-wider">Open Source</span>
            <div className="h-px w-16 bg-linear-to-r from-transparent via-purple-400 to-transparent"></div>
          </div>
          <h2 className="text-5xl font-bold text-white mb-6">
            {title}
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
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
              <div className="absolute inset-0 bg-linear-to-br from-violet-500/10 to-purple-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-slate-800/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 group-hover:border-violet-500/30 transition-all duration-500 shadow-xl shadow-slate-900/30 group-hover:shadow-2xl group-hover:shadow-violet-500/20 h-full flex flex-col">
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-violet-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-6 text-sm leading-relaxed grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1.5 bg-slate-700/50 text-slate-200 rounded-full text-xs font-medium border border-slate-600/50 group-hover:border-violet-500/30 transition-all duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                {project.github && (
                  <Button className="w-full bg-linear-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 group-hover:shadow-lg group-hover:shadow-violet-500/25 border-0">
                    <Github className="mr-3 h-4 w-4" />
                    View on GitHub
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}