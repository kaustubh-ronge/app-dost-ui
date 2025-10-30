'use client';
import { servicesHeroData } from '@/data/ServicePage/servicesHeroData';
import { motion } from 'framer-motion';

export default function ServicesHero() {
    const { tag, tagIcon: TagIcon, titleLine1, titleGradient, description, liveViewers } = servicesHeroData;

    return (
        <section className="relative pt-30 min-h-[80vh] flex items-center justify-center overflow-hidden">
            {/* Geometric Background */}
            <div className="absolute inset-0 bg-slate-50">
                <div className="absolute top-20 right-20 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-40 h-40 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-cyan-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-500"></div>
            </div>

            <div className="container mx-auto px-4 text-center relative z-10">
                <div className="max-w-3xl mx-auto">
                    {/* Tag with new design */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-lg border border-slate-200 mb-8"
                    >
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                        <TagIcon className="h-5 w-5 text-blue-600" />
                        <span className="text-slate-700 font-semibold text-sm">{tag}</span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-8 leading-tight"
                    >
                        <span className="block">{titleLine1}</span>
                        <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                            {titleGradient}
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed"
                    >
                        {description}
                    </motion.p>

                    {/* Stats Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap justify-center gap-8 text-sm text-slate-500"
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span>{liveViewers} viewing services</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span>24/7 Support Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span>Global Delivery</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute hidden md:bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1 h-3 bg-slate-400 rounded-full mt-2"
                    ></motion.div>
                </div>
            </motion.div>
        </section>
    );
}