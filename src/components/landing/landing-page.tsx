'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Shield, Vote, Eye, Zap, ArrowRight, Database, Lock, Users } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useRouter } from 'next/navigation';

export const LandingPage: React.FC = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push('/onboarding');
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      icon: Shield,
      title: 'Absolute Privacy',
      description: 'Vote with confidence. Your identity and choices are protected by cutting-edge Zero-Knowledge Proofs.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Database,
      title: 'Blockchain Storage',
      description: 'All polls and votes stored on Midnight Network (Cardano) for immutability and transparency.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Lock,
      title: 'Zero-Knowledge Proofs',
      description: 'Advanced cryptography ensures your vote is counted without revealing your identity.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Users,
      title: 'Decentralized',
      description: 'No central authority controls the platform. True democratic governance.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-white">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Animated background elements */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
            animate={{ 
              x: ['0%', '50%', '0%'], 
              y: ['0%', '50%', '0%'],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
            animate={{ 
              x: ['0%', '-50%', '0%'], 
              y: ['0%', '-50%', '0%'],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
            animate={{ 
              x: ['0%', '50%', '0%'], 
              y: ['0%', '-50%', '0%'],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative z-10 container mx-auto px-4 py-20">
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-5xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-20 h-20 bg-green-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl"
              >
                <Shield className="h-10 w-10 text-white" />
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 text-slate-900">
                MIDOPS
              </h1>
              
              <motion.p
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto mb-12 leading-relaxed"
              >
                Your Voice, Protected by Privacy.
                <br />
                Decentralized, Anonymous, and Secure Voting on the Midnight Network.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row justify-center gap-6 mb-16"
              >
                <Button
                  size="lg"
                  onClick={handleGetStarted}
                  className="px-8 py-4 text-lg bg-green-600 hover:bg-green-700 text-white shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl"
                >
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-4 text-lg border-green-300 text-green-700 hover:bg-green-50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  Learn More
                </Button>
              </motion.div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    variants={featureVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="group"
                  >
                    <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 hover:border-green-200 group-hover:-translate-y-2">
                      <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        {React.createElement(feature.icon, { className: `h-8 w-8 ${feature.color}` })}
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-slate-900">{feature.title}</h3>
                      <p className="text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-6">How It Works</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Three simple steps to participate in decentralized governance
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: '01',
                  title: 'Connect Wallet',
                  description: 'Connect your Lace wallet to access the platform securely',
                  icon: Shield,
                },
                {
                  step: '02',
                  title: 'Choose Your Role',
                  description: 'Decide whether you want to vote on proposals or create them',
                  icon: Vote,
                },
                {
                  step: '03',
                  title: 'Participate',
                  description: 'Cast votes or create polls with complete privacy protection',
                  icon: Zap,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="text-center group"
                >
                  <div className="relative mb-8">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                      {React.createElement(item.icon, { className: 'h-10 w-10 text-green-600' })}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Shape the Future?
              </h2>
              <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                Join the decentralized governance revolution. Your voice matters, and your privacy is guaranteed.
              </p>
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="px-8 py-4 text-lg bg-white text-green-600 hover:bg-green-50 shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Start Participating <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};