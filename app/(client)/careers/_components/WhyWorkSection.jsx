'use client';
import { motion } from 'framer-motion';
import { whyWorkData } from '@/data/CareerPage/whyWorkData';

export default function WhyWorkSection() {
    const { title, description, mainBenefits, additionalBenefits } = whyWorkData;

    return (
        <section className="py-24 bg-linear-to-br from-slate-50 via-white to-blue-50/20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-10 left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-20"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg mb-8"
                    >
                        <div className="w-2 h-2 bg-linear-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                        <span className="text-slate-700 font-semibold text-sm">WHY CHOOSE US</span>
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
                        className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
                    >
                        {description}
                    </motion.p>
                </div>

                {/* Main Benefits - Feature Cards */}
                <div className="grid lg:grid-cols-2 gap-8 mb-20">
                    {mainBenefits.map((benefit, index) => {
                        const IconComponent = benefit.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="group relative"
                            >
                                {/* Background Glow */}
                                <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>

                                {/* Main Card */}
                                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/60 group-hover:border-blue-200/80 transition-all duration-500 shadow-xl shadow-slate-200/30 group-hover:shadow-2xl group-hover:shadow-blue-200/20 h-full">
                                    <div className="flex items-start gap-6">
                                        {/* Icon */}
                                        <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${benefit.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg shrink-0`}>
                                            <IconComponent className="h-8 w-8 text-white" />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                                {benefit.title}
                                            </h3>
                                            <p className="text-slate-600 leading-relaxed text-lg">
                                                {benefit.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Additional Benefits - Perks Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-slate-200/60 shadow-xl"
                >
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold text-slate-900 mb-4">Amazing Perks & Benefits</h3>
                        <p className="text-slate-600 text-lg">Everything you need to do your best work and live your best life</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {additionalBenefits.map((benefit, index) => {
                            const IconComponent = benefit.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="group flex items-center gap-4 p-6 bg-slate-50/80 rounded-2xl border border-slate-200/60 hover:border-blue-200/80 transition-all duration-300 hover:bg-white/90"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${benefit.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md shrink-0`}>
                                        <IconComponent className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg mb-1">{benefit.title}</h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-center mt-16"
                >
                    <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                        <h3 className="text-2xl font-bold mb-4">Ready to join our team?</h3>
                        <p className="text-blue-100 mb-6 text-lg">Be part of something amazing</p>
                        <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105">
                            View Open Positions
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}