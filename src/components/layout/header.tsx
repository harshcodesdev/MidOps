'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Shield, Vote } from 'lucide-react';
import { WalletStatus } from '@/components/wallet/wallet-status';

export const Header: React.FC = () => {
  return (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-green-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50 shadow-sm"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Shield className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">
                      MIDOPS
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

              <WalletStatus />
        </div>
      </div>
    </motion.header>
  );
};
