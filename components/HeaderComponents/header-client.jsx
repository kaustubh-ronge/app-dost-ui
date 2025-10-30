'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, X, Cpu, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function HeaderClient({ navLinks, ctaButtonText }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur-2xl border-b border-blue-100/60 shadow-lg shadow-blue-500/5"
        >
            <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-6">

                {/* Logo - Completely Redesigned */}
                <Link
                    href="/"
                    className="flex items-center gap-3 group relative"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <div className="relative">
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: -2 }}
                            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-400/30 transition-all duration-500"
                        >
                            <Cpu className="h-6 w-6 text-white" />
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-1 rounded-xl border-2 border-white/20"
                            />
                        </motion.div>
                        <motion.div
                            className="absolute -top-1 -right-1 h-5 w-5 bg-linear-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Zap className="h-2 w-2 text-white" />
                        </motion.div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-2xl font-black bg-linear-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent tracking-tight">
                            AppDost
                        </span>
                        <span className="text-xs font-semibold text-blue-500/80 tracking-widest uppercase">
                            Complete IT Solutions
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation - Clean & Modern */}
                <nav className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link, index) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    'relative px-5 py-2.5 text-sm font-semibold transition-all duration-400 group/nav',
                                    isActive
                                        ? 'text-blue-600'
                                        : 'text-slate-600 hover:text-blue-500'
                                )}
                            >
                                <span className="relative z-10">{link.name}</span>

                                {isActive && (
                                    <motion.div
                                        layoutId="navIndicator"
                                        className="absolute inset-0 rounded-lg bg-blue-50 border border-blue-200/80"
                                        transition={{
                                            type: "spring",
                                            bounce: 0.15,
                                            duration: 0.6
                                        }}
                                    />
                                )}

                                {/* Hover underline effect */}
                                {/* Hover underline effect */}
                                <motion.div
                                    className="absolute bottom-1 left-5 right-5 h-0.5 bg-linear-to-r from-cyan-400 to-blue-500 rounded-full opacity-0 group-hover/nav:opacity-100"
                                    transition={{ duration: 0.3 }}
                                />


                            </Link>
                        );
                    })}
                </nav>

                {/* CTA Button - Refined Design */}
                <div className="hidden lg:flex items-center gap-4">
                    <Button className="group relative bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/25 border-0">
                        <span className="relative z-10 flex items-center gap-2">
                            {ctaButtonText}
                            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                        </span>
                    </Button>
                </div>

                {/* Mobile Menu Button - Sleek */}
                <div className="lg:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="rounded-xl text-slate-600 hover:text-blue-600 hover:bg-blue-50/80 transition-all duration-300 w-11 h-11"
                        aria-label="Toggle navigation menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-5 w-5 transition-all duration-300" />
                        ) : (
                            <Menu className="h-5 w-5 transition-all duration-300" />
                        )}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu - Modern Slide-in */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-blue-100/60 shadow-xl lg:hidden"
                    >
                        <div className="px-6 py-6 space-y-2">
                            {navLinks.map((link, index) => {
                                const isActive = pathname === link.href;
                                return (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className={cn(
                                                'block px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-300 border-2',
                                                isActive
                                                    ? 'text-blue-600 bg-blue-50/80 border-blue-200 shadow-sm'
                                                    : 'text-slate-600 hover:text-blue-500 border-transparent hover:bg-blue-50/50'
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                );
                            })}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: navLinks.length * 0.1 }}
                                className="pt-4"
                            >
                                <Button className="w-full bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3.5 rounded-xl font-semibold text-base transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 border-0">
                                    <span className="flex items-center justify-center gap-2">
                                        {ctaButtonText}
                                        <ArrowRight className="h-4 w-4" />
                                    </span>
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}