'use client';
import { motion } from 'framer-motion';
import { portfolioHeroData } from '@/data/PortfolioPage/portfolioHeroData';
import { Button } from '@/components/ui/button';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';

export default function PortfolioHero() {
    const { tag, titleLine1, titleGradient, description, recentActivity, liveViewers } = portfolioHeroData;

    return (
        <section className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
                <div className="absolute top-20 right-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-50 rounded-full blur-3xl opacity-30"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        
                        {/* Left Content */}
                        <div className="space-y-8">
                            {/* Tag */}
                            <div className="inline-flex items-center gap-3 px-5 py-2 bg-gray-100 rounded-full">
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                <span className="text-gray-700 font-medium text-sm">{tag}</span>
                            </div>

                            {/* Title */}
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                                {titleLine1}
                                <span className="block text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
                                    {titleGradient}
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                                {description}
                            </p>

                            {/* Stats */}
                            <div className="flex items-center gap-8">
                                {recentActivity && (
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-gray-900">{recentActivity.projects}</div>
                                        <div className="text-sm text-gray-500">Projects</div>
                                    </div>
                                )}
                                {liveViewers && (
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-gray-900">{liveViewers.count}</div>
                                        <div className="text-sm text-gray-500">Live Viewers</div>
                                    </div>
                                )}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2">
                                    View Portfolio
                                    <ExternalLink className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold flex items-center gap-2">
                                    <Github className="h-4 w-4" />
                                    GitHub
                                </Button>
                            </div>
                        </div>

                        {/* Right Content - Visual Elements */}
                        <div className="grid grid-cols-2 gap-6">
                            {/* Project Cards Preview */}
                            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-blue-500 rounded-lg"></div>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">Web Applications</h3>
                                <p className="text-gray-600 text-sm">Modern responsive web solutions</p>
                            </div>

                            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-purple-500 rounded-lg"></div>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">Mobile Apps</h3>
                                <p className="text-gray-600 text-sm">Cross-platform mobile experiences</p>
                            </div>

                            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-green-500 rounded-lg"></div>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">UI/UX Design</h3>
                                <p className="text-gray-600 text-sm">User-centered design systems</p>
                            </div>

                            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                    <div className="w-6 h-6 bg-orange-500 rounded-lg"></div>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">Open Source</h3>
                                <p className="text-gray-600 text-sm">Community contributions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}