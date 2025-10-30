'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLink, ArrowRight, Eye, Github, Play } from 'lucide-react';

export default function FeaturedProjectsSection({ data }) {
  const { title, description, projects, cta } = data;

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,rgba(120,119,198,0.03),rgba(255,255,255,0))]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 bg-white rounded-full shadow-sm border border-slate-200 mb-8"
          >
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
            </div>
            <span className="text-slate-700 font-semibold text-sm">SHOWCASE</span>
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

        {/* Projects Showcase */}
        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className={`flex flex-col lg:flex-row gap-8 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Project Visual */}
              <div className="flex-1">
                <div className="relative group">
                  {/* Main Project Card */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-500">
                    <div className={`h-64 rounded-2xl ${project.color} bg-linear-to-br relative overflow-hidden`}>
                      {/* Project Mockup */}
                      <div className="absolute inset-4 bg-white/10 rounded-lg border border-white/20">
                        <div className="absolute top-3 left-3 right-3 h-4 bg-white/20 rounded"></div>
                        <div className="absolute top-10 left-4 right-4 space-y-2">
                          <div className="h-2 bg-white/30 rounded"></div>
                          <div className="h-2 bg-white/30 rounded w-3/4"></div>
                          <div className="h-2 bg-white/30 rounded w-1/2"></div>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                          <div className="h-8 flex-1 bg-white/30 rounded"></div>
                          <div className="h-8 w-8 bg-white/30 rounded"></div>
                        </div>
                      </div>
                      
                      {/* Overlay Content */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <Button className="bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
                          <Play className="h-4 w-4" />
                          Live Demo
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full shadow-lg"></div>
                </div>
              </div>

              {/* Project Content */}
              <div className="flex-1">
                <div className="space-y-6">
                  {/* Project Header */}
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full mb-4">
                      <span className="text-slate-600 text-xs font-medium">{project.category || 'WEB APP'}</span>
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">{project.title}</h3>
                    <p className="text-blue-600 font-semibold text-lg">{project.company}</p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-500 mb-3">TECH STACK</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <Button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      View Project
                    </Button>
                    <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-3 rounded-xl font-semibold flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      Code
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        {cta && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-20"
          >
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to start your project?</h3>
              <p className="text-slate-600 mb-6">Let's build something amazing together</p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg">
                {cta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}