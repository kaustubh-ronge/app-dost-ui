'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { aboutData } from '@/data/HomePage/aboutData';

export default function AboutSection() {
    const { tag, tagIcon: TagIcon, title, description, cta, services } = aboutData;

    return (
        <section className="py-16 md:py-20 bg-gradient-to-br from-white via-purple-50/20 to-pink-50/10">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-6 md:space-y-8 order-2 lg:order-1"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-3 px-4 py-2 md:px-6 md:py-3 rounded-2xl bg-white/80 backdrop-blur-sm border border-purple-200/50 shadow-lg shadow-purple-500/10"
                        >
                            <TagIcon className="h-4 w-4 md:h-5 md:w-5 text-purple-600" />
                            <span className="text-purple-700 font-semibold text-xs md:text-sm">{tag}</span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent text-center lg:text-left"
                        >
                            {title}
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-lg md:text-xl text-slate-600 leading-relaxed text-center lg:text-left"
                        >
                            {description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex justify-center lg:justify-start"
                        >
                            <Button className="rounded-2xl px-8 py-3 md:px-10 md:py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-base md:text-lg shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-500 hover:scale-105 border-0">
                                {cta}
                                <ArrowRight className="ml-2 md:ml-3 h-4 w-4 md:h-5 md:w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Service Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 order-1 lg:order-2"
                    >
                        {services.map((service, index) => {
                            const IconComponent = service.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    whileHover={{ 
                                        scale: 1.05,
                                        y: -5,
                                        transition: { duration: 0.3 }
                                    }}
                                    className="group relative"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl lg:rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                                    <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-slate-200/60 group-hover:border-purple-200/80 transition-all duration-500 shadow-lg shadow-slate-200/30 group-hover:shadow-xl group-hover:shadow-purple-200/20 h-full">
                                        <div className={`h-12 w-12 md:h-16 md:w-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                                            <IconComponent className="h-6 w-6 md:h-8 md:w-8 text-white transform group-hover:scale-110 transition-transform duration-300" />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-3 md:mb-4 group-hover:text-purple-600 transition-colors duration-300">
                                            {service.title}
                                        </h3>
                                        <p className="text-slate-600 text-sm md:text-lg leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}