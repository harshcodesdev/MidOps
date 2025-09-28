'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Wallet, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  Database,
  Lock,
  Zap,
  Clock,
  FileText
} from 'lucide-react';
import { useWallet } from '@/lib/wallet/wallet-context';

interface TransactionSigningDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (txId: string) => void;
  onError: (error: string) => void;
  transactionType: 'create-poll' | 'vote';
  transactionData: {
    title: string;
    description?: string;
    category?: string;
    duration?: number;
    vote?: 'for' | 'against';
    proposalId?: string;
  };
}

export const TransactionSigningDialog: React.FC<TransactionSigningDialogProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onError,
  transactionType,
  transactionData,
}) => {
  const { walletInfo } = useWallet();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSigning, setIsSigning] = useState(false);
  const [txId, setTxId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const steps = [
    {
      title: 'Transaction Details',
      description: 'Review the transaction information',
      icon: FileText,
    },
    {
      title: 'Wallet Signing',
      description: 'Sign the transaction with your wallet',
      icon: Wallet,
    },
    {
      title: 'Zero-Knowledge Proof',
      description: 'Generating privacy proof',
      icon: Shield,
    },
    {
      title: 'Blockchain Submission',
      description: 'Submitting to Midnight Network',
      icon: Database,
    },
    {
      title: 'Transaction Complete',
      description: 'Transaction successfully submitted',
      icon: CheckCircle,
    },
  ];

  const handleSignTransaction = async () => {
    if (!walletInfo) {
      onError('Wallet not connected');
      return;
    }

    setIsSigning(true);
    setError(null);

    try {
      // Simulate the transaction signing process
      for (let step = 1; step < steps.length; step++) {
        setCurrentStep(step);
        
        // Simulate different delays for each step
        const delays = [2000, 3000, 1500, 2000]; // Wallet signing, ZK proof, submission, completion
        await new Promise(resolve => setTimeout(resolve, delays[step - 1] || 1000));
      }

      // Generate a mock transaction ID
      const mockTxId = `tx_${transactionType}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      setTxId(mockTxId);
      
      // Call success callback
      onSuccess(mockTxId);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Transaction failed';
      setError(errorMessage);
      onError(errorMessage);
    } finally {
      setIsSigning(false);
    }
  };

  const handleClose = () => {
    if (!isSigning) {
      setCurrentStep(0);
      setTxId(null);
      setError(null);
      onClose();
    }
  };

  const getTransactionDetails = () => {
    if (transactionType === 'create-poll') {
      return {
        type: 'Create Poll',
        action: 'Deploying smart contract for new governance poll',
        details: [
          { label: 'Title', value: transactionData.title },
          { label: 'Category', value: transactionData.category },
          { label: 'Duration', value: `${transactionData.duration} days` },
        ],
        contractType: 'Governance Poll Instance',
        privacyLevel: 'High (ZK-Proof)',
      };
    } else {
      return {
        type: 'Cast Vote',
        action: 'Submitting anonymous vote to governance poll',
        details: [
          { label: 'Proposal', value: transactionData.title },
          { label: 'Vote', value: transactionData.vote?.toUpperCase() },
          { label: 'Proposal ID', value: transactionData.proposalId?.slice(0, 8) + '...' },
        ],
        contractType: 'Vote Submission',
        privacyLevel: 'High (ZK-Proof)',
      };
    }
  };

  const transactionInfo = getTransactionDetails();

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-[95vw] max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-green-50 border-0 shadow-2xl mx-4">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-slate-700" />
            {transactionInfo.type} - Transaction Signing
          </DialogTitle>
          <DialogDescription className="text-slate-500">
            {transactionInfo.action}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">
                Step {currentStep + 1} of {steps.length}
              </span>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
              </Badge>
            </div>
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
            
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-1 sm:gap-2 text-xs sm:text-sm whitespace-nowrap ${
                    index <= currentStep ? 'text-green-600' : 'text-slate-400'
                  }`}
                >
                  <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    index < currentStep ? 'bg-green-600 text-white' :
                    index === currentStep ? 'bg-green-100 text-green-600' :
                    'bg-slate-100 text-slate-400'
                  }`}>
                    {index < currentStep ? (
                      <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                    ) : (
                      React.createElement(step.icon, { className: "h-3 w-3 sm:h-4 sm:w-4" })
                    )}
                  </div>
                  <span className="hidden xs:inline">{step.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction Details */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Transaction Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {transactionInfo.details.map((detail, index) => (
                  <div key={index} className="space-y-1">
                    <label className="text-xs text-slate-500 uppercase tracking-wide">
                      {detail.label}
                    </label>
                    <p className="text-sm font-medium text-slate-900 break-words">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Contract Type:</span>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {transactionInfo.contractType}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Privacy Level:</span>
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    {transactionInfo.privacyLevel}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-600">Network:</span>
                  <span className="text-sm font-medium text-slate-900">Midnight Testnet</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Wallet Context */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Wallet className="h-5 w-5 text-green-600" />
                Wallet Context
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2">
                <span className="text-sm text-slate-600">Address:</span>
                <code className="text-xs bg-slate-100 px-2 py-1 rounded break-all">
                  {walletInfo?.coinPublicKey.slice(0, 10)}...{walletInfo?.coinPublicKey.slice(-8)}
                </code>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Status:</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-green-600">Connected</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Transaction Fee:</span>
                <span className="text-sm font-medium text-slate-900">0.001 DUST</span>
              </div>
            </CardContent>
          </Card>

          {/* Zero-Knowledge Proof Details */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lock className="h-5 w-5 text-green-600" />
                Zero-Knowledge Proof Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-slate-50 p-3 rounded-lg space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Circuit ID:</span>
                  <span className="text-slate-700">governance_{transactionType}_circuit_v1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Input Hash:</span>
                  <span className="text-slate-700">0x{Math.random().toString(16).slice(2, 10)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Proof Hash:</span>
                  <span className="text-slate-700">0x{Math.random().toString(16).slice(2, 10)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Commitment:</span>
                  <span className="text-slate-700">0x{Math.random().toString(16).slice(2, 10)}...</span>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                This proof verifies your {transactionType === 'create-poll' ? 'poll creation' : 'vote'} 
                without revealing your identity or specific details to the public ledger.
              </p>
            </CardContent>
          </Card>

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 rounded-lg p-4"
            >
              <div className="flex items-center gap-2 text-red-600">
                <AlertCircle className="h-4 w-4" />
                <span className="font-medium">Transaction Failed</span>
              </div>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </motion.div>
          )}

          {/* Success Display */}
          {txId && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 border border-green-200 rounded-lg p-4"
            >
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span className="font-medium">Transaction Successful</span>
              </div>
              <p className="text-sm text-green-700 mt-1">
                Transaction ID: <code className="bg-green-100 px-1 rounded">{txId}</code>
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 pt-4">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isSigning}
              className="px-4 sm:px-6 w-auto"
            >
              {txId ? 'Close' : 'Cancel'}
            </Button>
            
            {!txId && !error && (
              <Button
                onClick={handleSignTransaction}
                disabled={isSigning}
                className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 w-auto"
              >
                {isSigning ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    <span className="hidden sm:inline">
                      {currentStep === 1 ? 'Signing...' : 
                       currentStep === 2 ? 'Generating Proof...' :
                       currentStep === 3 ? 'Submitting...' : 'Processing...'}
                    </span>
                    <span className="sm:hidden">Processing...</span>
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline">Sign Transaction</span>
                    <span className="sm:hidden">Sign</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
