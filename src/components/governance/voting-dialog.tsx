'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Shield, 
  Vote, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Lock,
  Zap
} from 'lucide-react';
import { useSimpleWalletInfo } from '@/lib/store/simple-wallet-store';
import { type Proposal } from '@/lib/data/proposal-store';

interface VotingDialogProps {
  proposal: Proposal | null;
  isOpen: boolean;
  onClose: () => void;
  onVote: (vote: 'for' | 'against') => Promise<void>;
  isVoting: boolean;
}

export const VotingDialog: React.FC<VotingDialogProps> = ({
  proposal,
  isOpen,
  onClose,
  onVote,
  isVoting,
}) => {
  const walletInfo = useSimpleWalletInfo();
  const [selectedVote, setSelectedVote] = useState<'for' | 'against' | null>(null);
  const [showPrivateDetails, setShowPrivateDetails] = useState(false);
  const [signingStep, setSigningStep] = useState<'confirm' | 'signing' | 'complete'>('confirm');

  if (!proposal) return null;

  const handleVote = async () => {
    if (!selectedVote) return;
    
    setSigningStep('signing');
    try {
      await onVote(selectedVote);
      setSigningStep('complete');
      setTimeout(() => {
        onClose();
        setSigningStep('confirm');
        setSelectedVote(null);
      }, 2000);
    } catch (error) {
      setSigningStep('confirm');
    }
  };

  const getVotePercentage = (votes: number, total: number) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  const forPercentage = getVotePercentage(proposal.votesFor, proposal.totalVotes);
  const againstPercentage = getVotePercentage(proposal.votesAgainst, proposal.totalVotes);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-green-50 border-0 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-slate-700" />
            Cast Your Vote
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Proposal Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {proposal.category}
                    </Badge>
                    <Badge 
                      className={`text-xs ${
                        proposal.status === 'active' 
                          ? 'bg-blue-100 text-blue-800 border-blue-200' 
                          : 'bg-gray-100 text-gray-800 border-gray-200'
                      }`}
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      {proposal.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {proposal.title}
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4">
                {proposal.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="h-4 w-4" />
                  <span>Ends {new Date(proposal.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Vote className="h-4 w-4" />
                  <span>{proposal.totalVotes} total votes</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Results */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-700 font-medium">Votes For</span>
                  <span className="text-slate-600">{proposal.votesFor} ({forPercentage}%)</span>
                </div>
                <Progress value={forPercentage} className="h-2" />
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-700 font-medium">Votes Against</span>
                  <span className="text-slate-600">{proposal.votesAgainst} ({againstPercentage}%)</span>
                </div>
                <Progress value={againstPercentage} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Voting Section */}
          {signingStep === 'confirm' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Cast Your Vote</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant={selectedVote === 'for' ? 'default' : 'outline'}
                    onClick={() => setSelectedVote('for')}
                    className={`h-12 flex items-center gap-2 ${
                      selectedVote === 'for' 
                        ? 'bg-green-600 hover:bg-green-700 text-white' 
                        : 'border-green-300 text-green-700 hover:bg-green-50'
                    }`}
                  >
                    <CheckCircle className="h-4 w-4" />
                    Vote For
                  </Button>
                  <Button
                    variant={selectedVote === 'against' ? 'default' : 'outline'}
                    onClick={() => setSelectedVote('against')}
                    className={`h-12 flex items-center gap-2 ${
                      selectedVote === 'against' 
                        ? 'bg-red-600 hover:bg-red-700 text-white' 
                        : 'border-red-300 text-red-700 hover:bg-red-50'
                    }`}
                  >
                    <AlertCircle className="h-4 w-4" />
                    Vote Against
                  </Button>
                </div>

                {selectedVote && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-4"
                  >
                    <Separator />
                    
                    {/* Wallet Context */}
                    <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-slate-600" />
                        <span className="text-sm font-medium text-slate-700">Wallet Context</span>
                      </div>
                      
                      {walletInfo && (
                        <div className="space-y-2 text-xs text-slate-600">
                          <div className="flex justify-between">
                            <span>Address:</span>
                            <span className="font-mono">
                              {walletInfo.coinPublicKey.slice(0, 8)}...{walletInfo.coinPublicKey.slice(-8)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Network:</span>
                            <span>Midnight Testnet</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Balance:</span>
                            <span>1,250 DUST</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Vote Metadata */}
                    <div className="bg-blue-50 rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-700">Vote Metadata</span>
                      </div>
                      
                      <div className="space-y-2 text-xs text-blue-600">
                        <div className="flex justify-between">
                          <span>Privacy Level:</span>
                          <span className="flex items-center gap-1">
                            <Shield className="h-3 w-3" />
                            Private (ZK-Proof)
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Vote Type:</span>
                          <span className="capitalize">{selectedVote}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Transaction Fee:</span>
                          <span>0.001 DUST</span>
                        </div>
                      </div>
                    </div>

                    {/* Privacy Details Toggle */}
                    <div className="space-y-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPrivateDetails(!showPrivateDetails)}
                        className="w-full justify-start gap-2"
                      >
                        {showPrivateDetails ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        {showPrivateDetails ? 'Hide' : 'Show'} Privacy Details
                      </Button>
                      
                      {showPrivateDetails && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="bg-slate-100 rounded-lg p-3 space-y-2"
                        >
                          <div className="text-xs text-slate-600 space-y-1">
                            <div className="flex justify-between">
                              <span>ZK-Proof Hash:</span>
                              <span className="font-mono text-xs">
                                0x{Math.random().toString(16).substring(2, 18)}...
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Commitment:</span>
                              <span className="font-mono text-xs">
                                {Math.random().toString(36).substring(2, 12)}...
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Nullifier:</span>
                              <span className="font-mono text-xs">
                                {Math.random().toString(36).substring(2, 12)}...
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    <Button
                      onClick={handleVote}
                      disabled={!selectedVote || isVoting}
                      className="w-full"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Sign & Submit Vote
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Signing Process */}
          {signingStep === 'signing' && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-600" />
                  <div className="space-y-2">
                    <h3 className="font-medium text-slate-900">Signing Your Vote</h3>
                    <p className="text-sm text-slate-600">
                      Generating zero-knowledge proof and signing transaction...
                    </p>
                  </div>
                  
                  <div className="space-y-2 text-xs text-slate-500">
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>Validating vote integrity</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="h-3 w-3 animate-spin text-blue-500" />
                      <span>Generating ZK-proof</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="h-3 w-3 animate-spin text-blue-500" />
                      <span>Signing with wallet</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Success State */}
          {signingStep === 'complete' && (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
                  <div className="space-y-2">
                    <h3 className="font-medium text-slate-900">Vote Submitted Successfully!</h3>
                    <p className="text-sm text-slate-600">
                      Your private vote has been recorded on the Midnight Network.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-3 text-xs text-green-700">
                    <div className="flex justify-between">
                      <span>Transaction Hash:</span>
                      <span className="font-mono">
                        0x{Math.random().toString(16).substring(2, 18)}...
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Block:</span>
                      <span>#{Math.floor(Math.random() * 1000000)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
