'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { openSourcePortfolioData } from '@/data/PortfolioPage/openSourcePortfolioData';
import { Star, Github, GitFork } from 'lucide-react'; // Changed Fork to GitFork

export default function OpenSourcePortfolio() {
  const { title, description, projects } = openSourcePortfolioData;

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-2xl shadow-sm mb-8"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-slate-700 font-semibold text-sm">OPEN SOURCE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            {description}
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 transition-all duration-500 shadow-sm hover:shadow-lg h-full flex flex-col">
                  
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${project.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="grow">
                      <h3 className="font-bold text-slate-900 text-lg leading-tight">{project.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed grow">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-slate-500">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="text-sm font-medium">{project.stars}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-500">
                        <GitFork className="h-4 w-4 text-slate-400" />
                        <span className="text-sm font-medium">{project.forks || '12'}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 p-0">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}