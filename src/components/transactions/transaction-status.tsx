'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, XCircle, ExternalLink, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { usePendingTransactions, useGovernanceActions } from '@/lib/store/governance-store';
import { type TransactionStatus } from '@/lib/contracts';
import { formatDistanceToNow } from 'date-fns';

export const TransactionStatusPanel: React.FC = () => {
  const pendingTransactions = usePendingTransactions();
  const { clearCompletedTransactions } = useGovernanceActions();

  if (pendingTransactions.length === 0) {
    return null;
  }

  const getStatusIcon = (status: TransactionStatus['status']) => {
    switch (status) {
      case 'pending':
        return <Loader2 className="h-4 w-4 animate-spin text-amber-600" />;
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-emerald-600" />;
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-slate-600" />;
    }
  };

  const getStatusColor = (status: TransactionStatus['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'confirmed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getTypeLabel = (type: TransactionStatus['type']) => {
    switch (type) {
      case 'proposal':
        return 'Create Proposal';
      case 'vote':
        return 'Cast Vote';
      case 'execution':
        return 'Execute Proposal';
      default:
        return 'Transaction';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-50 max-w-sm"
    >
      <Card className="border-slate-200 shadow-lg">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold text-slate-900">
              Transaction Status
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearCompletedTransactions}
              className="h-6 px-2 text-xs"
            >
              Clear
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 max-h-80 overflow-y-auto">
          <AnimatePresence>
            {pendingTransactions.map((transaction) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(transaction.status)}
                    <span className="text-sm font-medium text-slate-900">
                      {getTypeLabel(transaction.type)}
                    </span>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(transaction.status)}`}>
                    {transaction.status}
                  </Badge>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <div className="font-mono break-all">
                    {transaction.id.slice(0, 16)}...{transaction.id.slice(-8)}
                  </div>
                  <div>
                    {formatDistanceToNow(transaction.timestamp, { addSuffix: true })}
                  </div>
                </div>

                {transaction.status === 'pending' && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Confirmations</span>
                      <span>{transaction.confirmations}/6</span>
                    </div>
                    <Progress 
                      value={(transaction.confirmations / 6) * 100} 
                      className="h-1"
                    />
                  </div>
                )}

                {transaction.status === 'confirmed' && (
                  <div className="flex items-center gap-1 text-xs text-emerald-600">
                    <CheckCircle className="h-3 w-3" />
                    <span>Transaction confirmed</span>
                  </div>
                )}

                {transaction.status === 'failed' && (
                  <div className="flex items-center gap-1 text-xs text-red-600">
                    <XCircle className="h-3 w-3" />
                    <span>Transaction failed</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={() => {
                      // In a real app, this would open a block explorer
                      console.log('View transaction:', transaction.id);
                    }}
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View
                  </Button>
                </div>

                <Separator />
              </motion.div>
            ))}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
};
