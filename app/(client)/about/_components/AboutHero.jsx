'use client';
import { motion } from 'framer-motion';
import { aboutHeroData } from '@/data/AboutPage/aboutHeroData';

export default function AboutHero() {
    const {
        tag, tagIcon: TagIcon, titleLine1, titleGradient, description,
        features, mission, stats
    } = aboutHeroData;

    return (
        <section className="relative py-20 overflow-hidden bg-linear-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
            {/* Enhanced Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                    transition={{ rotate: { duration: 25, repeat: Infinity, ease: "linear" }, scale: { duration: 10, repeat: Infinity } }}
                    className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-linear-to-r from-blue-200/40 to-purple-200/40 blur-3xl"
                />
                <motion.div
                    animate={{ rotate: -360, scale: [1.1, 1, 1.1] }}
                    transition={{ rotate: { duration: 30, repeat: Infinity, ease: "linear" }, scale: { duration: 12, repeat: Infinity } }}
                    className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-linear-to-r from-cyan-200/40 to-blue-200/40 blur-3xl"
                />
            </div>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="space-y-10"
                    >
                        {/* Tag */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-blue-200/60 shadow-lg shadow-blue-500/10"
                        >
                            <TagIcon className="h-4 w-4 text-blue-600" />
                            <span className="text-blue-700 font-semibold text-sm tracking-wide">{tag}</span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 35 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight"
                        >
                            {titleLine1}
                            <span className="block bg-linear-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                                {titleGradient}
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-slate-600 leading-relaxed max-w-lg"
                        >
                            {description}
                        </motion.p>

                        {/* Features */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap items-center gap-6"
                        >
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.label}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="flex items-center gap-3">
                                        <feature.icon className={`h-5 w-5 ${feature.color} transform group-hover:scale-110 transition-transform duration-300`} />
                                        <span className="font-semibold text-slate-800 text-sm tracking-wide">{feature.label}</span>
                                    </div>
                                    {index < features.length - 1 && (
                                        <div className="hidden sm:block w-1 h-1 bg-slate-400 rounded-full"></div>
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Mission Statement */}
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500"></div>
                            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/60 group-hover:border-blue-200/70 transition-all duration-500 shadow-lg shadow-slate-200/20 group-hover:shadow-xl group-hover:shadow-blue-200/20">
                                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                    {mission.title}
                                </h3>
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    {mission.text}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Stats Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.9, delay: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.id}
                                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                whileHover={{ scale: 1.03, y: -5 }}
                                className={`${stat.colSpan ? 'sm:col-span-2' : 'sm:col-span-1'} group relative`}
                            >
                                {/* Background Glow */}
                                <div className={`absolute inset-0 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500 ${stat.isGradientCard
                                    ? 'bg-linear-to-br from-orange-500/10 to-red-600/10'
                                    : 'bg-linear-to-br from-blue-500/5 to-purple-500/5'
                                    }`}></div>

                                {/* Main Card */}
                                <div className={`relative rounded-2xl p-6 border transition-all duration-500 shadow-lg group-hover:shadow-xl backdrop-blur-sm ${stat.isGradientCard
                                    ? 'bg-linear-to-br from-orange-500 to-red-600 border-orange-400/30 group-hover:border-orange-300/50 shadow-orange-500/20 group-hover:shadow-orange-500/30'
                                    : 'bg-white/90 border-slate-200/60 group-hover:border-blue-200/70 shadow-slate-200/20 group-hover:shadow-blue-200/20'
                                    }`}>
                                    <div className={`flex flex-col text-center sm:text-left sm:flex-row items-center ${stat.asideValue ? 'sm:justify-between' : ''}`}>
                                        <div className="flex flex-col items-center sm:flex-row sm:items-center gap-3 mb-3 sm:mb-0">
                                            <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-md ${stat.isGradientCard
                                                ? stat.iconBg
                                                : `bg-linear-to-br ${stat.iconBg}`
                                                }`}>
                                                <stat.icon className={`h-5 w-5 text-white`} />
                                            </div>
                                            <div>
                                                {stat.value && (
                                                    <div className={`text-2xl font-black ${stat.isGradientCard ? 'text-white' : 'text-slate-900'
                                                        }`}>
                                                        {stat.value}
                                                    </div>
                                                )}
                                                {stat.label && (
                                                    <div className={`text-sm font-semibold tracking-wide ${stat.isGradientCard ? 'text-white/90' : 'text-slate-600'
                                                        }`}>
                                                        {stat.label}
                                                    </div>
                                                )}
                                                {stat.title && (
                                                    <div className="text-2xl font-black text-white">{stat.title}</div>
                                                )}
                                                {stat.subtitle && (
                                                    <div className="text-white/90 font-semibold text-sm tracking-wide">
                                                        {stat.subtitle}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        {stat.asideValue && (
                                            <div className="text-center sm:text-right">
                                                <div className="text-2xl font-black text-white">{stat.asideValue}</div>
                                                <div className="text-white/90 text-sm font-semibold tracking-wide">
                                                    {stat.asideLabel}
                                                </div>
                                            </div>
                                        )}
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