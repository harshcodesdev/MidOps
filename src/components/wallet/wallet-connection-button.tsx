'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useSimpleIsConnected, useSimpleIsConnecting, useSimpleWalletInfo, useSimpleWalletError, useSimpleWalletActions } from '@/lib/store/simple-wallet-store';

export const WalletConnectionButton: React.FC = () => {
  const isConnected = useSimpleIsConnected();
  const isConnecting = useSimpleIsConnecting();
  const walletInfo = useSimpleWalletInfo();
  const error = useSimpleWalletError();
  const { connect, disconnect, clearError } = useSimpleWalletActions();

  const handleConnect = async () => {
    if (error) {
      clearError();
    }
    await connect();
  };

  const handleDisconnect = async () => {
    await disconnect();
  };

  if (error) {
    return (
      <div className="space-y-3">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error}
          </AlertDescription>
        </Alert>
        <Button 
          onClick={handleConnect}
          variant="outline"
          className="w-full"
        >
          <Wallet className="mr-2 h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  if (isConnected && walletInfo) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3"
      >
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-emerald-800 text-sm font-medium">
            {`${walletInfo.coinPublicKey.slice(0, 6)}...${walletInfo.coinPublicKey.slice(-4)}`}
          </span>
          <Badge variant="secondary" className="text-xs">
            Connected
          </Badge>
        </div>
        <Button
          onClick={handleDisconnect}
          variant="outline"
          size="sm"
          className="text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          Disconnect
        </Button>
      </motion.div>
    );
  }

  return (
    <Button
      onClick={handleConnect}
      disabled={isConnecting}
      className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-2 h-10"
    >
      {isConnecting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <Wallet className="mr-2 h-4 w-4" />
          Connect Lace Wallet
        </>
      )}
    </Button>
  );
};
