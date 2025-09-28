'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Vote, 
  Users, 
  Shield, 
  ArrowRight, 
  CheckCircle,
  Globe,
  Lock,
  Zap,
  Eye,
  FileText
} from 'lucide-react';

interface ModeSelectionProps {
  onSelectMode: (mode: 'vote' | 'create') => void;
  onBack: () => void;
}

export const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelectMode, onBack }) => {
  const modes = [
    {
      id: 'vote',
      title: 'Cast Your Vote',
      description: 'Participate in community governance by voting on active proposals',
      icon: Vote,
      features: [
        'Vote on active proposals',
        'View voting results in real-time',
        'Complete privacy protection',
        'Anonymous participation'
      ],
      color: 'blue',
      gradient: 'from-blue-600 to-purple-600',
      bgGradient: 'from-blue-50 to-purple-50',
    },
    {
      id: 'create',
      title: 'Create Polls',
      description: 'Start new governance proposals and polls for community decisions',
      icon: Users,
      features: [
        'Create new proposals',
        'Set voting parameters',
        'Manage proposal lifecycle',
        'Track participation'
      ],
      color: 'emerald',
      gradient: 'from-emerald-600 to-blue-600',
      bgGradient: 'from-emerald-50 to-blue-50',
    },
  ];

  const stats = [
    { label: 'Active Proposals', value: '12', icon: Vote },
    { label: 'Total Votes', value: '2,847', icon: Users },
    { label: 'Community Members', value: '1,234', icon: Globe },
    { label: 'Privacy Level', value: '100%', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-emerald-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-12 pb-8"
        >
          <div className="max-w-6xl mx-auto px-6">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-white/80 hover:text-white hover:bg-white/10 mb-8"
            >
              ← Back to Home
            </Button>

            <div className="text-center">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
              >
                <Shield className="h-5 w-5 text-blue-400" />
                <span className="text-white/90 text-sm font-medium">Choose Your Participation Mode</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl font-bold text-white mb-4"
              >
                How would you like to
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                  participate?
                </span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-white/80 max-w-3xl mx-auto"
              >
                Select your preferred way to engage with the MIDOPS platform. 
                Both options require legal verification for security and legitimacy.
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Mode Selection Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-6xl mx-auto px-6 mb-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {modes.map((mode, index) => (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => onSelectMode(mode.id as 'vote' | 'create')}
              >
                <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 h-full">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-20 h-20 bg-gradient-to-r ${mode.bgGradient} rounded-3xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <mode.icon className={`h-10 w-10 text-${mode.color}-600`} />
                    </div>
                    <CardTitle className="text-2xl font-bold text-white mb-2">
                      {mode.title}
                    </CardTitle>
                    <p className="text-white/80 text-lg">
                      {mode.description}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      {mode.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + index * 0.1 + featureIndex * 0.05 }}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                          <span className="text-white/90">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <Button
                        className={`w-full bg-gradient-to-r ${mode.gradient} hover:opacity-90 text-white py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform group-hover:scale-105`}
                      >
                        {mode.title}
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-4xl mx-auto px-6 mb-12"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white text-center mb-8">Platform Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Privacy Notice */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="max-w-4xl mx-auto px-6 pb-12"
        >
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Lock className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Privacy & Security Notice</h4>
                <p className="text-white/80 text-sm leading-relaxed">
                  All participants must complete legal verification using zero-knowledge proofs. 
                  This ensures legitimate participation while maintaining complete privacy. 
                  Your personal information is never stored - only proof of legitimacy is recorded on the blockchain.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
