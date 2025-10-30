'use client';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { heroData } from '@/data/HomePage/heroData';

export default function HeroSection() {
  const {
    tag, tagIcon: TagIcon, titleLine1, titleGradient, titleLine3,
    description, stats, ctaPrimary, ctaSecondary, features, cards
  } = heroData;

  return (
    <section className="relative min-h-screen pb-20 flex items-center pt-30 justify-center overflow-hidden bg-linear-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 10, repeat: Infinity }
          }}
          className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-linear-to-r from-blue-200/40 to-purple-200/40 blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.1, 1, 1.1]
          }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
            scale: { duration: 12, repeat: Infinity }
          }}
          className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-linear-to-r from-cyan-200/40 to-blue-200/40 blur-3xl"
        />
        {/* Additional floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 h-4 w-4 rounded-full bg-blue-300/30"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/3 right-1/3 h-3 w-3 rounded-full bg-purple-300/30"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content - Enhanced */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-12"
          >
            {/* Tag - Consistent Design */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-blue-200/60 shadow-lg shadow-blue-500/10"
            >
              <TagIcon className="h-4 w-4 text-blue-600" />
              <span className="text-blue-700 font-semibold text-sm tracking-wide">{tag}</span>
            </motion.div>

            {/* Title - Enhanced Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl lg:text-6xl xl:text-7xl font-black text-slate-900 leading-tight tracking-tight"
            >
              {titleLine1}
              <span className="block bg-linear-to-r from-blue-500 via-cyan-500 to-cyan-600 bg-clip-text text-transparent">
                {titleGradient}
              </span>
              {titleLine3}
            </motion.h1>

            {/* Description - Improved Readability */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-slate-600 leading-relaxed max-w-lg"
            >
              {description}
            </motion.p>

            {/* Stats - Enhanced Layout */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-10"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05 }}
                  className="text-center group"
                >
                  <div className={`flex items-center gap-3 text-2xl font-black text-slate-900 mb-2`}>
                    <stat.icon className={`h-6 w-6 ${stat.color} transform group-hover:scale-110 transition-transform duration-300`} />
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-500 font-semibold tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons - Consistent Styling */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Button className="rounded-2xl px-9 py-3.5 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-base shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-500 hover:scale-105 group">
                {ctaPrimary}
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button variant="outline" className="rounded-2xl px-9 py-3.5 border-2 border-slate-300 hover:border-blue-500 text-slate-700 hover:text-blue-600 font-semibold text-base transition-all duration-500 hover:scale-105 group">
                {ctaSecondary}
                <Play className="ml-2 h-4 w-4 transform group-hover:scale-110 transition-transform duration-300" />
              </Button>
            </motion.div>

            {/* Features - Enhanced Grid */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/50"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="text-center group p-3 rounded-xl hover:bg-white/50 transition-all duration-300"
                >
                  <div className="flex justify-center mb-2">
                    <feature.icon className={`h-6 w-6 ${feature.color} transform group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <div className="font-semibold text-slate-800 text-xs tracking-wide group-hover:text-blue-600 transition-colors duration-300">
                    {feature.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Enhanced Cards */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {cards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className={`${card.colSpan ? 'sm:col-span-2' : 'sm:col-span-1'} group relative`}
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-purple-500/5 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-500"></div>

                  {/* Main Card */}
                  <div className={`relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 group-hover:border-blue-200/70 transition-all duration-500 shadow-lg shadow-slate-200/20 group-hover:shadow-xl group-hover:shadow-blue-200/20`}>
                    <div className={`flex flex-col text-center sm:text-left sm:flex-row items-center ${card.aside ? 'sm:justify-between' : ''}`}>
                      <div className="flex flex-col items-center sm:flex-row sm:items-center gap-3 mb-3 sm:mb-0">
                        <div className={`h-12 w-12 rounded-xl bg-linear-to-br ${card.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-md`}>
                          {IconComponent && <IconComponent className="h-5 w-5 text-white" />}
                        </div>
                        <div>
                          <div className="text-2xl font-black text-slate-900">{card.title}</div>
                          <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider mt-1">
                            {card.subtitle}
                          </div>
                        </div>
                      </div>
                      {card.aside && (
                        <div className="text-center sm:text-right">
                          <div className="text-lg font-bold text-slate-900">{card.aside.title}</div>
                          <div className={`text-xs font-semibold ${card.aside.color} tracking-wide`}>
                            {card.aside.subtitle}
                          </div>
                        </div>
                      )}
                    </div>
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