'use client';
import { motion } from 'framer-motion';
import { careersHeroData } from '@/data/CareerPage/careersHeroData';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, MapPin, Clock } from 'lucide-react';

export default function CareersHero() {
  const { tag, tagIcon: TagIcon, titleLine1, titleGradient, description } = careersHeroData;

  return (
    <section className="min-h-screen mt-10 pb-10 flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-size-[64px_64px]"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div className="space-y-8">
              {/* Tag */}
              <div className="inline-flex items-center gap-3 px-5 py-2 bg-white rounded-full shadow-sm border border-gray-200">
                <TagIcon className="h-4 w-4 text-blue-600" />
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
                <div className="text-center">
                  <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
                    <Users className="h-5 w-5 text-blue-600" />
                    50+
                  </div>
                  <div className="text-sm text-gray-500">Team Members</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
                    <MapPin className="h-5 w-5 text-purple-600" />
                    10+
                  </div>
                  <div className="text-sm text-gray-500">Countries</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
                    <Clock className="h-5 w-5 text-green-600" />
                    24/7
                  </div>
                  <div className="text-sm text-gray-500">Flexible Hours</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2">
                  View Open Positions
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold">
                  Learn About Culture
                </Button>
              </div>
            </div>

            {/* Right Content - Team Visual */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {/* Team Member Cards */}
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      <div className="w-6 h-6 bg-blue-500 rounded-lg"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Engineering</h3>
                    <p className="text-gray-600 text-sm">Build innovative solutions</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                      <div className="w-6 h-6 bg-green-500 rounded-lg"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Design</h3>
                    <p className="text-gray-600 text-sm">Create beautiful experiences</p>
                  </div>
                </div>
                <div className="space-y-6 mt-12">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                      <div className="w-6 h-6 bg-purple-500 rounded-lg"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Product</h3>
                    <p className="text-gray-600 text-sm">Shape the future</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                      <div className="w-6 h-6 bg-orange-500 rounded-lg"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Marketing</h3>
                    <p className="text-gray-600 text-sm">Share our story</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full shadow-lg"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full shadow-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}