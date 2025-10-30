'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { contactFormData } from '@/data/ContactPage/contactFormData';
import { MessageCircle, Phone, Mail, MapPin, Clock, Send, User, Building, MessageSquare } from 'lucide-react';

export default function ContactFormInfoSection() {
  const { formFields, submitButtonText, quickContacts, officeInfo, businessHours } = contactFormData;

  const [formData, setFormData] = useState(
    formFields.reduce((acc, field) => {
      acc[field.name] = '';
      return acc;
    }, {})
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <section className="py-24 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity }
          }}
          className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1.1, 1, 1.1]
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 10, repeat: Infinity }
          }}
          className="absolute bottom-10 left-10 w-40 h-40 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-2xl"
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-400/10 to-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Form - Beautiful Colorful Design */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              {/* Form Header */}
              <div className="text-center lg:text-left mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-2xl border border-purple-200/60 shadow-lg mb-6"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                  <span className="text-purple-700 font-semibold text-sm">SEND US A MESSAGE</span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-5xl font-bold text-slate-900 mb-4"
                >
                  Let's Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Something Amazing</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-slate-600"
                >
                  Ready to start your project? Send us a message and we'll get back to you within 24 hours.
                </motion.p>
              </div>

              {/* Beautiful Form Container */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl blur-xl"></div>
                
                {/* Main Form */}
                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl border border-white/60 shadow-2xl p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {formFields.filter(f => f.type !== 'textarea').map((field, index) => {
                        const IconComponent = field.icon;
                        const iconColors = [
                          'from-blue-500 to-cyan-500',
                          'from-purple-500 to-pink-500',
                          'from-green-500 to-emerald-500',
                          'from-orange-500 to-red-500'
                        ];
                        
                        return (
                          <motion.div
                            key={field.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + index * 0.1 }}
                            className="group"
                          >
                            <label className="text-sm font-semibold text-slate-700 mb-3 block">
                              {field.label} {field.required && '*'}
                            </label>
                            <div className="relative">
                              {IconComponent && (
                                <div className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-xl bg-gradient-to-r ${iconColors[index % iconColors.length]} flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300`}>
                                  <IconComponent className="h-5 w-5 text-white" />
                                </div>
                              )}
                              {field.type === 'select' ? (
                                <select
                                  name={field.name}
                                  value={formData[field.name]}
                                  onChange={handleChange}
                                  required={field.required}
                                  className="w-full pl-16 pr-4 py-4 bg-white/80 border border-slate-200/60 rounded-2xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200/50 transition-all duration-300 backdrop-blur-sm"
                                >
                                  <option value="">Select {field.label}</option>
                                  {field.options.map((option) => (
                                    <option key={option.value} value={option.value}>
                                      {option.label}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  type={field.type}
                                  name={field.name}
                                  value={formData[field.name]}
                                  onChange={handleChange}
                                  required={field.required}
                                  className="w-full pl-16 pr-4 py-4 bg-white/80 border border-slate-200/60 rounded-2xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200/50 transition-all duration-300 backdrop-blur-sm"
                                  placeholder={field.placeholder}
                                />
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Message Field */}
                    {formFields.filter(f => f.type === 'textarea').map((field, index) => (
                      <motion.div
                        key={field.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="group"
                      >
                        <label className="text-sm font-semibold text-slate-700 mb-3 block">
                          {field.label} {field.required && '*'}
                        </label>
                        <div className="relative">
                          <div className="absolute left-4 top-4 w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300">
                            <MessageSquare className="h-5 w-5 text-white" />
                          </div>
                          <textarea
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            required={field.required}
                            rows={6}
                            className="w-full pl-16 pr-4 py-4 bg-white/80 border border-slate-200/60 rounded-2xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200/50 transition-all duration-300 backdrop-blur-sm resize-none"
                            placeholder={field.placeholder}
                          />
                        </div>
                      </motion.div>
                    ))}

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                      >
                        <Send className="mr-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                        {submitButtonText}
                      </Button>
                    </motion.div>
                  </form>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Information - Colorful Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {/* Quick Contact Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {quickContacts.map((contact, index) => {
                  const IconComponent = contact.icon;
                  const cardGradients = [
                    'from-blue-500/10 to-cyan-500/10 border-blue-200/50',
                    'from-purple-500/10 to-pink-500/10 border-purple-200/50',
                    'from-green-500/10 to-emerald-500/10 border-green-200/50',
                    'from-orange-500/10 to-red-500/10 border-orange-200/50'
                  ];
                  
                  const iconGradients = [
                    'from-blue-500 to-cyan-500',
                    'from-purple-500 to-pink-500',
                    'from-green-500 to-emerald-500',
                    'from-orange-500 to-red-500'
                  ];

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="group"
                    >
                      <div className={`bg-gradient-to-br ${cardGradients[index]} backdrop-blur-sm rounded-3xl p-6 border hover:border-opacity-80 transition-all duration-500 shadow-lg hover:shadow-xl h-full`}>
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${iconGradients[index]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                            <IconComponent className="h-7 w-7 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 text-lg">{contact.title}</h3>
                            <p className="text-slate-600 text-sm">{contact.note}</p>
                          </div>
                        </div>
                        {contact.type === 'email' ? (
                          <a href={contact.link} className="text-slate-900 font-semibold text-lg hover:text-purple-600 transition-colors duration-300">
                            {contact.value}
                          </a>
                        ) : (
                          <div className="space-y-1">
                            {contact.values.map((val, idx) => (
                              <div key={idx} className="text-slate-900 font-semibold text-lg">{val}</div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Office Locations */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl p-8 border border-indigo-200/50 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{officeInfo.title}</h3>
                </div>
                <div className="space-y-6">
                  {officeInfo.locations.map((office, index) => (
                    <div key={index} className="flex items-start gap-4 group">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mt-2 group-hover:scale-150 transition-transform duration-300"></div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 text-lg mb-1">{office.city}</h4>
                        <p className="text-slate-600 mb-2">{office.address}</p>
                        <p className="text-slate-500 text-sm bg-white/50 rounded-full px-3 py-1 inline-block">
                          {office.type}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-br from-emerald-500/10 to-green-500/10 backdrop-blur-sm rounded-3xl p-8 border border-emerald-200/50 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{businessHours.title}</h3>
                </div>
                <div className="space-y-4">
                  {businessHours.hours.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-emerald-200/30 last:border-b-0 group">
                      <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors duration-300">
                        {item.day}
                      </span>
                      <span className={`font-semibold ${item.highlightColor || 'text-slate-900'} group-hover:scale-110 transition-transform duration-300`}>
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}