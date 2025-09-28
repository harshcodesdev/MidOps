'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Vote, 
  History, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Calendar,
  Users,
  Shield
} from 'lucide-react';
import { ProposalCard } from '@/components/governance/proposal-card';
import { VotingDialog } from '@/components/governance/voting-dialog';
import { useProposalStore, type Proposal } from '@/lib/data/proposal-store';
import { useWallet } from '@/lib/wallet/wallet-context';
import { getVoterVerificationStatus, clearVoterVerification } from '@/lib/utils/verification';
import { toast } from 'sonner';

interface VoterDashboardProps {
  onBack: () => void;
}

export const VoterDashboard: React.FC<VoterDashboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('active');
  const [isVoting, setIsVoting] = useState(false);
  const [showVotingDialog, setShowVotingDialog] = useState(false);
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);

  const { walletInfo } = useWallet();
  const { 
    proposals, 
    addVote, 
    getActiveProposals,
    getUserVotes
  } = useProposalStore();
  const activeProposals = getActiveProposals();
  const userVotes = walletInfo ? getUserVotes(walletInfo.coinPublicKey) : [];
  const verificationData = getVoterVerificationStatus(walletInfo?.coinPublicKey);

  const handleVote = async (proposalId: string, vote: 'for' | 'against') => {
    if (!walletInfo) {
      toast.error('Please connect your wallet to vote');
      return;
    }

    setIsVoting(true);
    try {
      // Simulate wallet transaction
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay
      const txId = `tx_vote_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      // Add vote to store
      addVote({
        proposalId,
        voterAddress: walletInfo.coinPublicKey,
        vote,
      });
      
      toast.success(`Vote "${vote}" submitted successfully! Transaction: ${txId.slice(0, 8)}...`);
    } catch (error) {
      console.error('Vote failed:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to submit vote');
    } finally {
      setIsVoting(false);
    }
  };

  const handleViewDetails = (proposalId: string) => {
    toast.info(`Viewing details for proposal ${proposalId}`);
  };


  const getVoteStats = () => {
    const totalVotes = userVotes.length;
    const votesFor = userVotes.filter(v => v.vote === 'for').length;
    const votesAgainst = userVotes.filter(v => v.vote === 'against').length;
    const participationRate = proposals.length > 0 ? (totalVotes / proposals.length) * 100 : 0;

    return { totalVotes, votesFor, votesAgainst, participationRate };
  };

  const voteStats = getVoteStats();

  const recentVotes = userVotes.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-green-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Vote className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Voter Dashboard</h1>
                <p className="text-sm text-slate-600">Participate in governance</p>
              </div>
            </div>
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-slate-600 hover:text-slate-900"
            >
              Back
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Vote className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Votes</p>
                  <p className="text-2xl font-bold text-slate-900">{voteStats.totalVotes}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Votes For</p>
                  <p className="text-2xl font-bold text-slate-900">{voteStats.votesFor}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Votes Against</p>
                  <p className="text-2xl font-bold text-slate-900">{voteStats.votesAgainst}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Participation</p>
                  <p className="text-2xl font-bold text-slate-900">{voteStats.participationRate.toFixed(1)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Proposals */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-slate-100">
                <TabsTrigger value="active">Active Proposals</TabsTrigger>
                <TabsTrigger value="all">All Proposals</TabsTrigger>
                <TabsTrigger value="history">My Votes</TabsTrigger>
              </TabsList>

              <TabsContent value="active" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">Active Proposals</h2>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    {activeProposals.length} Active
                  </Badge>
                </div>
                
                <div className="space-y-4">
                  {activeProposals.map((proposal) => (
                    <ProposalCard
                      key={proposal.id}
                      proposal={proposal}
                      onVote={handleVote}
                      onViewDetails={handleViewDetails}
                      isVoting={isVoting}
                    />
                  ))}
                  
                  {activeProposals.length === 0 && (
                    <Card className="border-green-200">
                      <CardContent className="p-12 text-center">
                        <Clock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">No Active Proposals</h3>
                        <p className="text-slate-600">There are currently no active proposals to vote on.</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="all" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">All Proposals</h2>
                  <Badge variant="outline">{proposals.length} Total</Badge>
                </div>
                
                <div className="space-y-4">
                  {proposals.map((proposal) => (
                    <ProposalCard
                      key={proposal.id}
                      proposal={proposal}
                      onVote={handleVote}
                      onViewDetails={handleViewDetails}
                      isVoting={isVoting}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="history" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">My Voting History</h2>
                  <Badge variant="outline">{recentVotes.length} Votes</Badge>
                </div>
                
                <div className="space-y-4">
                  {recentVotes.map((vote, index) => {
                    const proposal = proposals.find(p => p.id === vote.proposalId);
                    if (!proposal) return null;

                    return (
                      <Card key={index} className="border-green-200">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-slate-900 mb-1">
                                {proposal.title}
                              </h3>
                              <p className="text-sm text-slate-600 mb-2">
                                {proposal.description.slice(0, 100)}...
                              </p>
                              <div className="flex items-center gap-4 text-sm text-slate-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {new Date(vote.timestamp).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  {proposal.totalVotes} total votes
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Badge 
                                className={`${
                                  vote.vote === 'for' 
                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                                    : 'bg-red-100 text-red-800 border-red-200'
                                }`}
                              >
                                {vote.vote === 'for' ? (
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                ) : (
                                  <XCircle className="h-3 w-3 mr-1" />
                                )}
                                {vote.vote}
                              </Badge>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewDetails(proposal.id)}
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                View
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                  
                  {recentVotes.length === 0 && (
                    <Card className="border-green-200">
                      <CardContent className="p-12 text-center">
                        <History className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">No Votes Yet</h3>
                        <p className="text-slate-600">Start participating by voting on active proposals.</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Verification Status */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Verification Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {verificationData ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm font-medium text-green-800">Verified Voter</span>
                    </div>
                    <div className="text-xs text-slate-600 space-y-1">
                      <div className="flex justify-between">
                        <span>Document:</span>
                        <span className="capitalize">{verificationData.documentType.replace('_', ' ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Country:</span>
                        <span>{verificationData.country}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Verified:</span>
                        <span>{new Date(verificationData.verifiedAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ZK Proof:</span>
                        <span className="font-mono text-xs">{verificationData.zkProofHash.slice(0, 8)}...</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        clearVoterVerification();
                        toast.success('Verification cleared. Please re-verify to continue voting.');
                        onBack();
                      }}
                      className="w-full text-xs"
                    >
                      Re-verify Identity
                    </Button>
                  </div>
                ) : (
                  <div className="text-center space-y-3">
                    <XCircle className="h-8 w-8 text-red-500 mx-auto" />
                    <p className="text-sm text-red-600">Not Verified</p>
                    <p className="text-xs text-slate-500">
                      You need to complete identity verification to vote.
                    </p>
                    <Button
                      size="sm"
                      onClick={onBack}
                      className="w-full bg-red-600 hover:bg-red-700 text-white"
                    >
                      Complete Verification
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Wallet Info */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Vote className="h-5 w-5 text-green-600" />
                  Voting Power
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-slate-900">1.0</p>
                  <p className="text-sm text-slate-600">Voting Weight</p>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Address:</span>
                    <span className="font-mono text-xs">
                      {walletInfo?.coinPublicKey.slice(0, 8)}...{walletInfo?.coinPublicKey.slice(-6)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Network:</span>
                    <span className="text-green-600">Midnight Testnet</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => setActiveTab('active')}
                >
                  <Vote className="h-4 w-4 mr-2" />
                  View Active Proposals
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-green-200 text-green-700 hover:bg-green-50"
                  onClick={() => setActiveTab('history')}
                >
                  <History className="h-4 w-4 mr-2" />
                  My Voting History
                </Button>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Voting Dialog */}
      {selectedProposal && (
        <VotingDialog
          proposal={selectedProposal}
          isOpen={showVotingDialog}
          onClose={() => {
            setShowVotingDialog(false);
            setSelectedProposal(null);
          }}
          onVote={(vote) => selectedProposal ? handleVote(selectedProposal.id, vote) : Promise.resolve()}
          isVoting={isVoting}
        />
      )}
    </div>
  );
};
