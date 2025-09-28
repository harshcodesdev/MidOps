'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  Vote, 
  Users, 
  Lock, 
  Zap, 
  ArrowRight, 
  CheckCircle,
  Globe,
  Eye,
  FileText,
  Wallet,
  Database,
  Smartphone
} from 'lucide-react';
import { useWallet } from '@/lib/wallet/wallet-context';
import { useRouter } from 'next/navigation';

export const OnboardingPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { isConnected, isConnecting, connect, error } = useWallet();
  const router = useRouter();

  const steps = [
    {
      title: 'Welcome to MIDOPS',
      description: 'A privacy-first decentralized governance platform',
      icon: Shield,
      content: 'Welcome to the future of democratic participation. MIDOPS combines the power of blockchain technology with complete privacy protection, allowing you to vote and create polls without compromising your identity.',
    },
    {
      title: 'How It Works',
      description: 'Understanding the platform mechanics',
      icon: Zap,
      content: 'Our platform uses zero-knowledge proofs and smart contracts on the Midnight Network (Cardano) to ensure your votes are private, secure, and verifiable. Every action is recorded on the blockchain while keeping your identity completely anonymous.',
    },
    {
      title: 'Your Role',
      description: 'Choose how you want to participate',
      icon: Users,
      content: 'You can either vote on existing polls or create your own governance proposals. Voters can participate in community decisions, while creators can deploy smart contracts for their polls and manage the voting process.',
    },
    {
      title: 'Privacy & Security',
      description: 'Your data is protected',
      icon: Lock,
      content: 'All votes are encrypted using zero-knowledge proofs. Your personal information is never stored on the blockchain - only proof of your eligibility to vote. This ensures complete anonymity while maintaining democratic integrity.',
    },
    {
      title: 'Ready to Start',
      description: 'Connect your wallet to begin',
      icon: Wallet,
      content: 'To participate in governance, you\'ll need to connect your Lace wallet. This allows you to sign transactions and interact with smart contracts while maintaining your privacy through our advanced cryptographic systems.',
    },
  ];

  const features = [
    {
      icon: Vote,
      title: 'Anonymous Voting',
      description: 'Cast votes without revealing your identity',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Database,
      title: 'Blockchain Storage',
      description: 'All polls and votes stored on Midnight Network',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Shield,
      title: 'Zero-Knowledge Proofs',
      description: 'Advanced cryptography ensures privacy',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Globe,
      title: 'Decentralized',
      description: 'No central authority controls the platform',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleConnect();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConnect = async () => {
    try {
      await connect();
      // Redirect to dashboard after successful connection
      router.push('/dashboard');
    } catch (error) {
      console.error('Connection failed:', error);
    }
  };

  const handleSkip = () => {
    router.push('/dashboard');
  };

  // If already connected, redirect to dashboard
  React.useEffect(() => {
    if (isConnected) {
      router.push('/dashboard');
    }
  }, [isConnected, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-green-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">MIDOPS</h1>
                <p className="text-sm text-slate-600">Privacy-First Voting Platform</p>
              </div>
            </div>
            <Button
              onClick={handleSkip}
              variant="ghost"
              className="text-slate-600 hover:text-slate-900"
            >
              Skip Tutorial
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-700">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="text-sm text-slate-500">
                {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
              </span>
            </div>
            <Progress 
              value={((currentStep + 1) / steps.length) * 100} 
              className="h-2"
            />
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Step Content */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center lg:text-left">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                  {React.createElement(steps[currentStep].icon, { className: "h-8 w-8 text-green-600" })}
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {steps[currentStep].title}
                </h2>
                <p className="text-lg text-slate-600 mb-2">
                  {steps[currentStep].description}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {steps[currentStep].content}
                </p>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between">
                <Button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  variant="outline"
                  className="px-6"
                >
                  Previous
                </Button>
                
                <Button
                  onClick={handleNext}
                  disabled={isConnecting}
                  className="bg-green-600 hover:bg-green-700 text-white px-8"
                >
                  {isConnecting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Connecting...
                    </>
                  ) : currentStep === steps.length - 1 ? (
                    'Connect Wallet & Continue'
                  ) : (
                    'Next'
                  )}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>

              {/* Error Display */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-4"
                >
                  <div className="flex items-center gap-2 text-red-600">
                    <div className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-sm font-medium">Connection Error</span>
                  </div>
                  <p className="text-sm text-red-700 mt-1">{error}</p>
                </motion.div>
              )}
            </motion.div>

            {/* Right Side - Features */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-slate-900 text-center lg:text-left">
                Platform Features
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                    className="group"
                  >
                    <Card className="border-green-200 hover:border-green-300 transition-all duration-300 hover:shadow-lg group-hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                          {React.createElement(feature.icon, { className: `h-6 w-6 ${feature.color}` })}
                        </div>
                        <h4 className="font-semibold text-slate-900 mb-2">
                          {feature.title}
                        </h4>
                        <p className="text-sm text-slate-600">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Shield className="h-6 w-6 text-green-600" />
                <h3 className="text-xl font-semibold text-slate-900">
                  Built on Midnight Network
                </h3>
              </div>
              <p className="text-slate-600 max-w-2xl mx-auto">
                MIDOPS is powered by Cardano's Midnight Network, providing 
                enterprise-grade privacy and security for decentralized governance. 
                Your votes are protected by cutting-edge zero-knowledge cryptography.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};