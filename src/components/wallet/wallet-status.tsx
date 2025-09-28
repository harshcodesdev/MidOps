'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Wallet, 
  ChevronDown, 
  LogOut, 
  Copy, 
  Check,
  AlertCircle
} from 'lucide-react';
import { useWallet } from '@/lib/wallet/wallet-context';
import { toast } from 'sonner';

export const WalletStatus: React.FC = () => {
  const { walletInfo, isConnected, isConnecting, connect, disconnect, error, clearError } = useWallet();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleConnect = async () => {
    try {
      await connect();
    } catch (error) {
      console.error('Connection failed:', error);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect();
      setIsOpen(false);
    } catch (error) {
      console.error('Disconnection failed:', error);
    }
  };

  const handleCopyAddress = async () => {
    if (walletInfo?.coinPublicKey) {
      try {
        await navigator.clipboard.writeText(walletInfo.coinPublicKey);
        setCopied(true);
        toast.success('Address copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        toast.error('Failed to copy address');
      }
    }
  };

  if (!isConnected) {
    return (
      <div className="flex items-center gap-2">
        {error && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-red-600 text-sm"
          >
            <AlertCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Connection failed</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearError}
              className="h-6 w-6 p-0"
            >
              ×
            </Button>
          </motion.div>
        )}
        
        <Button
          onClick={handleConnect}
          disabled={isConnecting}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              Connecting...
            </>
          ) : (
            <>
              <Wallet className="h-4 w-4 mr-2" />
              Connect Wallet
            </>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className="flex items-center gap-2 border-green-200 hover:border-green-300 hover:bg-green-50"
      >
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <Wallet className="h-4 w-4" />
        <span className="hidden sm:inline font-mono text-sm">
          {walletInfo?.coinPublicKey.slice(0, 6)}...{walletInfo?.coinPublicKey.slice(-4)}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-80 z-50"
          >
            <Card className="border-green-200 shadow-xl">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900">Wallet Connected</h3>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    Connected
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-500 uppercase tracking-wide">Address</label>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="flex-1 text-xs bg-slate-100 p-2 rounded font-mono break-all">
                        {walletInfo?.coinPublicKey}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleCopyAddress}
                        className="h-8 w-8 p-0"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 uppercase tracking-wide">Network</label>
                    <div className="mt-1 text-sm text-slate-700">
                      Midnight Testnet
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-500 uppercase tracking-wide">Status</label>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm text-slate-700">Active</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <Button
                    onClick={handleDisconnect}
                    variant="outline"
                    className="w-full border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Disconnect Wallet
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
