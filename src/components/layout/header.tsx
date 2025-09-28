'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Shield, Vote } from 'lucide-react';
import { WalletConnectionButton } from '@/components/wallet/wallet-connection-button';

export const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Moon className="h-8 w-8 text-slate-900" />
                <Shield className="h-4 w-4 text-slate-600 absolute -bottom-1 -right-1" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Midnight Governance
                </h1>
                <p className="text-xs text-slate-600">
                  Privacy-First Voting Platform
                </p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#dashboard"
              className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
            >
              Dashboard
            </a>
            <a
              href="#proposals"
              className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
            >
              Proposals
            </a>
            <a
              href="#create"
              className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
            >
              Create Proposal
            </a>
          </nav>

          <WalletConnectionButton />
        </div>
      </div>
    </motion.header>
  );
};
