
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight, Zap, Globe, Cpu, Layers } from 'lucide-react';
import Floating3DBackground from './components/Floating3DBackground';
import ServiceCard from './components/ServiceCard';
import AIConsultant from './components/AIConsultant';
import { SERVICES, PACKAGES } from './constants';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Floating3DBackground />
      <AIConsultant />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 glass-card px-6 py-4 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg animate-pulse" />
            <span className="text-xl font-bold font-orbitron tracking-tighter">NOVANEXUS</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-gray-300">
            <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
            <a href="#packages" className="hover:text-blue-400 transition-colors">Customization</a>
            <a href="#automation" className="hover:text-blue-400 transition-colors">Automation</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors underline decoration-blue-500 underline-offset-4">Hire Us</a>
          </div>
          <button className="px-5 py-2 rounded-full bg-blue-600 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all">
            Get Started
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative px-6 py-20 lg:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8"
            >
              <Zap className="w-3 h-3" /> Digital Evolution Starts Here
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black font-orbitron mb-8 leading-tight"
            >
              Architecting the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500">
                Digital Nexus
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12"
            >
              We provide enterprise-grade digital infrastructure, automation, and high-performance development services. 
              Transform your vision into a robust digital asset.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="px-8 py-4 bg-blue-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all group">
                Explore Services <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 glass-card rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all">
                View Theme Packages
              </button>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="px-6 py-24 bg-gradient-to-b from-transparent to-black/40">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-5xl font-black font-orbitron mb-4">OUR CORE SERVICES</h2>
                <p className="text-gray-400">Scalable solutions from backend architecture to global marketing strategy.</p>
              </div>
              <div className="flex gap-4">
                <div className="p-4 glass-card rounded-xl flex items-center gap-4">
                  <div className="p-2 bg-blue-500/10 rounded-lg"><Cpu className="text-blue-400" /></div>
                  <div>
                    <div className="text-xs text-gray-500">Infrastructure</div>
                    <div className="text-sm font-bold">100% Reliable</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((s, idx) => (
                <ServiceCard key={s.id} service={s} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Customization Packages */}
        <section id="packages" className="px-6 py-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black font-orbitron mb-4 uppercase">Themes & Customization</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Not just a product—a service. Purchase our high-end themes or automation workflows, 
                and our engineers will handle the deployment and custom integration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PACKAGES.map((pkg, idx) => (
                <motion.div
                  key={pkg.id}
                  whileHover={{ y: -10 }}
                  className="glass-card rounded-3xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all"
                >
                  <div className="aspect-video bg-gradient-to-br from-blue-900/40 to-black relative flex items-center justify-center p-8 overflow-hidden">
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                      <Layers className="w-full h-full text-blue-500" />
                    </div>
                    <div className="relative z-10 text-center">
                      <div className="px-3 py-1 bg-blue-500/20 rounded-full text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2 border border-blue-500/30">
                        {pkg.type} PACKAGE
                      </div>
                      <h3 className="text-2xl font-bold font-orbitron leading-tight">{pkg.name}</h3>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-3xl font-black font-orbitron text-white">{pkg.price}</span>
                      <span className="text-xs text-blue-400 font-bold bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                        {pkg.customizationTier} TIER
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-6">Includes {pkg.baseService} base with white-glove setup and 15 days of maintenance.</p>
                    <button className="w-full py-4 bg-white text-black font-black rounded-xl hover:bg-blue-500 hover:text-white transition-all text-sm uppercase">
                      Select Package
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Marketing/Automation Promo */}
        <section id="automation" className="px-6 py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
            
            <div className="max-w-7xl mx-auto glass-card rounded-[40px] p-8 md:p-16 border border-white/10 flex flex-col lg:flex-row items-center gap-12">
                <div className="flex-grow">
                    <div className="inline-block px-4 py-1 bg-amber-500/20 border border-amber-500/40 rounded-full text-amber-500 text-xs font-bold mb-6">
                        AI-DRIVEN MARKETING
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black font-orbitron mb-8 leading-tight uppercase">
                        Master the <br /> 
                        <span className="text-blue-500">Automation</span> Era
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-xl">
                        Stop wasting time on repetitive tasks. We build complex automation systems for sales pipelines, 
                        lead generation, and social media distribution that work 24/7.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span className="text-sm text-gray-300">Facebook & IG Ads</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span className="text-sm text-gray-300">Youtube Growth</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span className="text-sm text-gray-300">Custom CRM Dev</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full" />
                            <span className="text-sm text-gray-300">API Workflows</span>
                        </div>
                    </div>
                    <button className="px-8 py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-all">
                        Request a Strategy Call
                    </button>
                </div>
                <div className="w-full lg:w-1/3 aspect-square relative">
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping opacity-20" />
                    <div className="relative z-10 w-full h-full glass-card rounded-full flex items-center justify-center p-12 border-blue-500/20">
                        <Globe className="w-full h-full text-blue-500/40" />
                    </div>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 bg-blue-600 rounded" />
                        <span className="font-bold font-orbitron">NOVANEXUS</span>
                    </div>
                    <p className="text-xs text-gray-500">&copy; 2025 NovaNexus Digital. All rights reserved.</p>
                </div>
                <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-500">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Changelog</a>
                </div>
                <div className="flex gap-4">
                    <button className="p-2 glass-card rounded-lg hover:bg-white/10"><ChevronRight className="w-4 h-4" /></button>
                    <button className="p-2 glass-card rounded-lg hover:bg-white/10"><ChevronRight className="w-4 h-4 rotate-180" /></button>
                </div>
            </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
