'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Copy, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useSimpleWalletInfo } from '@/lib/store/simple-wallet-store';
import { toast } from 'sonner';

export const WalletInfoCard: React.FC = () => {
  const walletInfo = useSimpleWalletInfo();
  const [showFullKeys, setShowFullKeys] = React.useState(false);

  if (!walletInfo) {
    return null;
  }

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard`);
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const formatKey = (key: string) => {
    if (showFullKeys) {
      return key;
    }
    return `${key.slice(0, 8)}...${key.slice(-8)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-slate-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-slate-900">
              Wallet Information
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                Connected
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toast.info('Wallet info refreshed')}
                className="h-8 w-8 p-0"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  Coin Public Key
                </label>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFullKeys(!showFullKeys)}
                    className="h-6 px-2 text-xs"
                  >
                    {showFullKeys ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(walletInfo.coinPublicKey, 'Coin public key')}
                    className="h-6 px-2 text-xs"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <div className="bg-slate-50 rounded-md p-3 font-mono text-sm text-slate-800 break-all">
                {formatKey(walletInfo.coinPublicKey)}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700">
                  Encryption Public Key
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(walletInfo.encryptionPublicKey, 'Encryption public key')}
                  className="h-6 px-2 text-xs"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
              <div className="bg-slate-50 rounded-md p-3 font-mono text-sm text-slate-800 break-all">
                {formatKey(walletInfo.encryptionPublicKey)}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <div className="text-xs text-slate-500 text-center">
              Connected to Midnight Testnet
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
