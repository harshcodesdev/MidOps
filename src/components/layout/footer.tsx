'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="border-t border-green-200 bg-gradient-to-r from-green-50 to-white"
        >
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-slate-900">MIDOPS</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              A privacy-first governance platform built on Midnight Network, 
              enabling secure and anonymous voting for decentralized organizations.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://docs.midnight.network"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors"
                >
                  Midnight Docs
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/midnight-network"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors"
                >
                  GitHub
                  <Github className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Network</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-sm text-slate-600">Midnight Testnet</span>
              </div>
              <p className="text-xs text-slate-500">
                Built with Compact smart contracts and zero-knowledge proofs
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-500">
              © 2024 MIDOPS. Built for privacy and transparency.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-500">Powered by</span>
              <span className="text-xs font-medium text-slate-700">Midnight Network</span>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};
