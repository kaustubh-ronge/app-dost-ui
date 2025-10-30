'use client';
import { motion } from 'framer-motion';
import { supportData } from '@/data/AboutPage/supportData';
import { CheckCircle } from '@/lib/icons';

export default function SupportSection() {
    const { title, description, featureList, supportCards } = supportData;

    return (
        <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/20 to-purple-50/10">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <motion.h2
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-5xl font-black bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent"
                        >
                            {title}
                        </motion.h2>
                        
                        <motion.p
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-xl text-slate-600 leading-relaxed"
                        >
                            {description}
                        </motion.p>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="space-y-4"
                        >
                            {featureList.map((feature, index) => (
                                <motion.div 
                                    key={index}
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
                                >
                                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                    <span className="text-slate-700 font-semibold text-lg">{feature}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Support Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="grid gap-6"
                    >
                        {supportCards.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                whileHover={{ scale: 1.03, y: -5 }}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500"></div>
                                <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 group-hover:border-blue-200/70 transition-all duration-500 shadow-lg shadow-slate-200/20 group-hover:shadow-xl group-hover:shadow-blue-200/20">
                                    <div className="flex items-center gap-5">
                                        <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-500 shadow-md`}>
                                            <div className="text-white transform group-hover:scale-110 transition-transform duration-300">
                                                <feature.icon className="h-6 w-6" />
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-slate-800 text-lg mb-2 group-hover:text-blue-600 transition-colors duration-300">
                                                {feature.title}
                                            </h3>
                                            <p className="text-slate-600 text-lg leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}