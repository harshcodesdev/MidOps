'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Vote, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  Users, 
  Clock,
  Shield,
  Wallet,
  Database,
  Lock,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { useWallet } from '@/lib/wallet/wallet-context';
import { formatDistanceToNow } from 'date-fns';
import { type Proposal } from '@/lib/data/proposal-store';

interface VotingModalProps {
  proposal: Proposal;
  isOpen: boolean;
  onClose: () => void;
  onVote: (proposalId: string, vote: 'for' | 'against') => Promise<void>;
  isVoting?: boolean;
}

export const VotingModal: React.FC<VotingModalProps> = ({
  proposal,
  isOpen,
  onClose,
  onVote,
  isVoting = false,
}) => {
  const { walletInfo } = useWallet();
  const [selectedVote, setSelectedVote] = useState<'for' | 'against' | null>(null);
  const [isSigning, setIsSigning] = useState(false);

  const votePercentage = proposal.totalVotes > 0 
    ? (proposal.votesFor / proposal.totalVotes) * 100 
    : 0;

  const againstPercentage = 100 - votePercentage;

  const handleVote = async (vote: 'for' | 'against') => {
    if (!walletInfo) {
      return;
    }

    setSelectedVote(vote);
    setIsSigning(true);

    try {
      // Simulate the transaction signing process
      await new Promise(resolve => setTimeout(resolve, 2000)); // Wallet signing
      await new Promise(resolve => setTimeout(resolve, 1500)); // ZK proof generation
      await new Promise(resolve => setTimeout(resolve, 1000)); // Network submission

      // Generate a mock transaction ID
      const mockTxId = `tx_vote_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      // Call the actual vote function
      await onVote(proposal.id, vote);
      
      // Show completion state briefly before closing
      setIsSigning(false);
      
      // Close modal after a brief delay to show completion
      setTimeout(() => {
        setSelectedVote(null);
        onClose();
      }, 1500);
      
    } catch (error) {
      console.error('Vote signing failed:', error);
      setSelectedVote(null);
      setIsSigning(false);
    }
  };

  const getStatusColor = (status: Proposal['status']) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'passed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusIcon = (status: Proposal['status']) => {
    switch (status) {
      case 'active':
        return <Clock className="h-3 w-3" />;
      case 'passed':
        return <CheckCircle className="h-3 w-3" />;
      case 'rejected':
        return <XCircle className="h-3 w-3" />;
      case 'pending':
        return <Clock className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const isActive = proposal.status === 'active';
  const timeRemaining = formatDistanceToNow(new Date(proposal.endDate), { addSuffix: true });

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-white to-green-50 border-0 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Vote className="h-5 w-5 text-slate-700" />
              Vote on Proposal
            </DialogTitle>
            <DialogDescription className="text-slate-500">
              {proposal.title}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Proposal Details */}
            <Card className="border-green-200">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {proposal.category}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(proposal.status)}`}>
                        {getStatusIcon(proposal.status)}
                        <span className="ml-1 capitalize">{proposal.status}</span>
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-semibold text-slate-900 leading-tight">
                      {proposal.title}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 leading-relaxed">
                  {proposal.description}
                </p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="h-4 w-4" />
                    <span>{isActive ? `Ends ${timeRemaining}` : `Ended ${timeRemaining}`}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users className="h-4 w-4" />
                    <span>{proposal.totalVotes} votes</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Current Results */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Database className="h-5 w-5 text-green-600" />
                  Current Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 font-medium">Votes For</span>
                    <span className="text-slate-600">{proposal.votesFor} ({votePercentage.toFixed(1)}%)</span>
                  </div>
                  <Progress value={votePercentage} className="h-2 bg-green-100" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-700 font-medium">Votes Against</span>
                    <span className="text-slate-600">{proposal.votesAgainst} ({againstPercentage.toFixed(1)}%)</span>
                  </div>
                  <Progress value={againstPercentage} className="h-2 bg-red-100" />
                </div>
              </CardContent>
            </Card>

            {/* Voting Section */}
            {isActive && walletInfo && !isSigning && (
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    Cast Your Vote
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Your vote will be recorded anonymously using zero-knowledge proofs
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      variant={selectedVote === 'for' ? 'default' : 'outline'}
                      onClick={() => setSelectedVote('for')}
                      className={`h-16 flex flex-col items-center gap-2 ${
                        selectedVote === 'for'
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'border-green-300 text-green-700 hover:bg-green-50'
                      }`}
                    >
                      <CheckCircle className="h-6 w-6" />
                      <span className="font-semibold">Vote For</span>
                    </Button>
                    <Button
                      variant={selectedVote === 'against' ? 'default' : 'outline'}
                      onClick={() => setSelectedVote('against')}
                      className={`h-16 flex flex-col items-center gap-2 ${
                        selectedVote === 'against'
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'border-red-300 text-red-700 hover:bg-red-50'
                      }`}
                    >
                      <XCircle className="h-6 w-6" />
                      <span className="font-semibold">Vote Against</span>
                    </Button>
                  </div>

                  {selectedVote && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4 overflow-hidden"
                    >
                      <Separator />
                      
                      {/* Wallet Context */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-slate-700 flex items-center gap-2">
                          <Wallet className="h-4 w-4" /> Wallet Context
                        </h4>
                        <div className="bg-slate-50 p-3 rounded-lg space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Address:</span>
                            <code className="text-xs bg-slate-100 px-2 py-1 rounded">
                              {walletInfo.coinPublicKey.slice(0, 10)}...{walletInfo.coinPublicKey.slice(-8)}
                            </code>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Network:</span>
                            <span className="text-slate-700">Midnight Testnet</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Balance:</span>
                            <span className="text-slate-700">1000 DUST </span>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Vote Details */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-slate-700 flex items-center gap-2">
                          <Lock className="h-4 w-4" /> Vote Details
                        </h4>
                        <div className="bg-slate-50 p-3 rounded-lg space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Proposal ID:</span>
                            <code className="text-xs bg-slate-100 px-2 py-1 rounded">
                              {proposal.id.slice(0, 8)}...
                            </code>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Your Vote:</span>
                            <Badge className={selectedVote === 'for' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {selectedVote.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Privacy Level:</span>
                            <span className="text-slate-700">High (ZK-Proof)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Transaction Fee:</span>
                            <span className="text-slate-700">0.001 DUST</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 pt-4">
                        <Button
                          variant="outline"
                          onClick={() => setSelectedVote(null)}
                          disabled={isVoting || isSigning}
                          className="px-4 sm:px-6 w-auto"
                        >
                          Change Vote
                        </Button>
                        <Button
                          onClick={() => handleVote(selectedVote)}
                          disabled={isVoting || isSigning}
                          className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 w-auto"
                        >
                          {isVoting || isSigning ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              {isSigning ? 'Signing...' : 'Processing...'}
                            </>
                          ) : (
                            <>
                              Sign & Submit Vote
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Signing Process Section */}
            {isSigning && (
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    Signing Transaction
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Please wait while your vote is being processed...
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Progress Steps */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-700">
                        Processing your vote...
                      </span>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Signing
                      </Badge>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>

                  {/* Transaction Details */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700 flex items-center gap-2">
                      <Database className="h-4 w-4" /> Transaction Details
                    </h4>
                    <div className="bg-slate-50 p-3 rounded-lg space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Proposal:</span>
                        <span className="text-slate-700">{proposal.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Your Vote:</span>
                        <Badge className={selectedVote === 'for' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {selectedVote?.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Network:</span>
                        <span className="text-slate-700">Midnight Testnet</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Privacy:</span>
                        <span className="text-slate-700">Zero-Knowledge Proof</span>
                      </div>
                    </div>
                  </div>

                  {/* Loading Animation */}
                  <div className="text-center py-8">
                    <Loader2 className="h-12 w-12 text-green-600 mx-auto mb-4 animate-spin" />
                    <p className="text-slate-600">Signing your vote with your wallet...</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Not Connected State */}
            {!walletInfo && (
              <Card className="border-amber-200 bg-amber-50">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-amber-800 mb-2">
                    Wallet Not Connected
                  </h3>
                  <p className="text-amber-700">
                    Please connect your wallet to vote on this proposal.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Closed Proposal */}
            {!isActive && (
              <Card className="border-slate-200 bg-slate-50">
                <CardContent className="p-6 text-center">
                  <Clock className="h-12 w-12 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">
                    Voting Closed
                  </h3>
                  <p className="text-slate-600">
                    This proposal is no longer accepting votes.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="flex justify-end pt-4">
            <Button variant="outline" onClick={onClose} className="px-4 sm:px-6 w-auto">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

    </>
  );
};
