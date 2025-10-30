'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { footerData } from '@/data/FooterData/footerData';

export default function Footer() {
  const {
    companyName, companySlogan, companyDescription, socialLinks, quickLinks, servicesLinks,
    contactInfo, trustBadges, copyrightYear, bottomLinks, builtWith, stats
  } = footerData;

  return (
    <footer className="bg-linear-to-br mt-20 from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Trust Badges - Moved to top */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border-b border-slate-700/50 bg-slate-800/30 backdrop-blur-sm"
      >
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {trustBadges.map((badge, index) => {
              const BadgeIcon = badge.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/40 hover:bg-slate-700/40 border border-slate-700/50 transition-all duration-300"
                >
                  <div className="shrink-0">
                    <BadgeIcon className="h-7 w-7 text-blue-400" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white text-sm">{badge.text}</div>
                    <div className="text-slate-400 text-xs">{badge.subtext}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 lg:gap-12">

          {/* Company Info - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">{companyName.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-linear-to-r from-white to-slate-200 bg-clip-text text-transparent">
                  {companyName}
                </h3>
                <p className="text-slate-400 text-sm font-medium">{companySlogan}</p>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed text-sm">
              {companyDescription}
            </p>

            {/* Social Links - Enhanced */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-11 w-11 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/50 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 backdrop-blur-sm"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-6 bg-linear-to-r from-white to-slate-200 bg-clip-text text-transparent">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center gap-3 group "
                  >
                    <div className="w-2 h-2 bg-linear-to-r from-blue-500 to-purple-600 rounded-full transition-transform duration-300 group-hover:scale-150"></div>
                    <span className="group-hover:font-medium">{link.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Our Services - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-6 bg-linear-to-r from-white to-slate-200 bg-clip-text text-transparent">
              Our Services
            </h4>
            <ul className="space-y-3">
              {servicesLinks.map((service, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <Link
                    href={service.href}
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center gap-3 group "
                  >
                    <div className="w-2 h-2 bg-linear-to-r from-green-500 to-emerald-600 rounded-full transition-transform duration-300 group-hover:scale-150"></div>
                    <span className="group-hover:font-medium">{service.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            <h4 className="text-lg font-semibold mb-6 bg-linear-to-r from-white to-slate-200 bg-clip-text text-transparent">
              Contact Info
            </h4>

            <div className="space-y-5">
              {Object.entries(contactInfo).map(([key, info]) => (
                <motion.div
                  key={key}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-800/30 transition-all duration-300"
                >
                  <div className={`p-0 rounded-lg ${info.color} bg-opacity-10  shrink-0`}>
                    <info.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-400 text-sm font-medium capitalize">{key}</p>
                    {key === 'email' ? (
                      <a href={`mailto:${info.value}`} className="text-white hover:text-blue-400 transition-colors text-sm block truncate">
                        {info.value}
                      </a>
                    ) : key === 'phone' ? (
                      <div className="text-white text-sm space-y-1">
                        {info.numbers.map((number, idx) => (
                          <div key={idx} className="hover:text-blue-400 transition-colors cursor-pointer">
                            {number}
                          </div>
                        ))}
                      </div>
                    ) : key === 'offices' ? (
                      <div className="text-white text-sm space-y-1">
                        {info.locations.map((location, idx) => (
                          <div key={idx} className="hover:text-blue-400 transition-colors cursor-pointer">
                            {location}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-white text-sm">{info.text}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Footer - Enhanced */}
      <div className="border-t border-slate-700/50 bg-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

            {/* Copyright and Links */}
            <div className="flex flex-col sm:flex-row items-center gap-4 text-slate-400 text-sm">
              <div className="text-center sm:text-left">
                <span>© {copyrightYear} {companyName}. All rights reserved.</span>
              </div>

              <div className="flex items-center gap-6">
                {bottomLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="hover:text-white transition-colors duration-300 hover:font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Built With and Stats */}
            <div className="flex flex-col sm:flex-row items-center gap-6 text-slate-400 text-sm">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50">
                <builtWith.icon className={`h-4 w-4 ${builtWith.color}`} />
                <span>{builtWith.text}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <stats.visitorsIcon className={`h-4 w-4 ${stats.visitorsColor}`} />
                  <span>{stats.visitors}</span>
                </div>

                <div className="flex items-center gap-2 bg-linear-to-r from-green-500/20 to-emerald-600/20 px-3 py-1 rounded-full border border-green-500/20">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-white font-medium text-sm">{stats.liveViewers}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}