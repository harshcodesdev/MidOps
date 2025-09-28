'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Vote, Eye, Zap, ArrowRight, Github, ExternalLink } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WalletInfoCard } from '@/components/wallet/wallet-info-card';
import { StatsOverview } from '@/components/dashboard/stats-overview';
import { ProposalCard, type Proposal } from '@/components/governance/proposal-card';
import { CreateProposalForm } from '@/components/governance/create-proposal-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useSimpleIsConnected, useSimpleWalletActions } from '@/lib/store/simple-wallet-store';
import { ClientWalletProvider } from '@/components/providers/client-wallet-provider';
import { toast } from 'sonner';

// Mock data for demonstration
const mockStats = {
  totalProposals: 42,
  activeProposals: 8,
  totalVotes: 1247,
  participationRate: 73,
  userVotes: 12,
  userProposals: 3,
};

const mockProposals: Proposal[] = [
  {
    id: '1',
    title: 'Implement Privacy-Enhanced Treasury Management',
    description: 'Proposal to upgrade the treasury management system with enhanced privacy features using zero-knowledge proofs for transaction validation while maintaining transparency for governance decisions.',
    creator: '0x1234567890abcdef1234567890abcdef12345678',
    status: 'active',
    votesFor: 156,
    votesAgainst: 23,
    totalVotes: 179,
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    category: 'Treasury',
  },
  {
    id: '2',
    title: 'Community Grant Program for Privacy Tools',
    description: 'Establish a quarterly grant program to fund development of privacy-preserving tools and applications built on Midnight Network, with a budget allocation of 100,000 DUST tokens.',
    creator: '0xabcdef1234567890abcdef1234567890abcdef12',
    status: 'active',
    votesFor: 89,
    votesAgainst: 45,
    totalVotes: 134,
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    category: 'Community',
  },
  {
    id: '3',
    title: 'Protocol Upgrade: Enhanced ZK-SNARK Integration',
    description: 'Technical proposal to integrate the latest ZK-SNARK improvements for better performance and reduced proof generation time in smart contract execution.',
    creator: '0x9876543210fedcba9876543210fedcba98765432',
    status: 'passed',
    votesFor: 234,
    votesAgainst: 12,
    totalVotes: 246,
    endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
    category: 'Technical',
  },
];

function HomePageContent() {
  const isConnected = useSimpleIsConnected();
  const { createProposal, castVote } = useSimpleWalletActions();
  const [activeTab, setActiveTab] = React.useState('dashboard');

  const handleVote = async (proposalId: string, vote: 'for' | 'against') => {
    if (!isConnected) {
      toast.error('Please connect your wallet to vote');
      return;
    }

    try {
      toast.loading('Submitting your vote...');
      const txId = await castVote(proposalId, vote);
      toast.dismiss();
      toast.success(`Vote "${vote}" submitted successfully! Transaction: ${txId.slice(0, 8)}...`);
    } catch (error) {
      toast.dismiss();
      console.error('Vote failed:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to submit vote');
    }
  };

  const handleCreateProposal = async (data: any) => {
    if (!isConnected) {
      toast.error('Please connect your wallet to create a proposal');
      return;
    }

    try {
      const txId = await createProposal(data);
      console.log('Proposal created with transaction:', txId);
    } catch (error) {
      console.error('Create proposal failed:', error);
      throw new Error(error instanceof Error ? error.message : 'Failed to create proposal');
    }
  };

  const handleViewDetails = (proposalId: string) => {
    toast.info(`Viewing details for proposal ${proposalId}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="container mx-auto px-4 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Shield className="h-8 w-8 text-slate-700" />
                <Badge variant="outline" className="text-sm">
                  Powered by Midnight Network
                </Badge>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Privacy-First
                <span className="text-slate-600"> Governance Platform</span>
              </h1>
              
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Vote on proposals, create governance initiatives, and participate in decentralized 
                decision-making with complete privacy protection through zero-knowledge proofs.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {[
                  {
                    icon: Shield,
                    title: 'Privacy Protected',
                    description: 'Your votes remain private while results stay transparent',
                  },
                  {
                    icon: Vote,
                    title: 'Democratic Governance',
                    description: 'Participate in fair and transparent decision-making',
                  },
                  {
                    icon: Zap,
                    title: 'Zero-Knowledge Proofs',
                    description: 'Powered by cutting-edge cryptographic technology',
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="bg-slate-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-6 w-6 text-slate-700" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {isConnected && <WalletInfoCard />}
              
              <Card className="border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold text-slate-900">
                    Quick Links
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <a
                    href="https://docs.midnight.network"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Midnight Documentation
                  </a>
                  <a
                    href="https://github.com/midnight-network"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                  <div className="pt-2 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-2">Network Status</div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-xs text-slate-600">Testnet Active</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 bg-white border border-slate-200">
                  <TabsTrigger value="dashboard" className="data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                    Dashboard
                  </TabsTrigger>
                  <TabsTrigger value="proposals" className="data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                    Proposals
                  </TabsTrigger>
                  <TabsTrigger value="create" className="data-[state=active]:bg-slate-900 data-[state=active]:text-white">
                    Create Proposal
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="dashboard" className="space-y-6">
                  <StatsOverview stats={mockStats} isConnected={isConnected} />
                  
                  <Card className="border-slate-200">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-slate-900">
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockProposals.slice(0, 2).map((proposal) => (
                          <ProposalCard
                            key={proposal.id}
                            proposal={proposal}
                            onVote={handleVote}
                            onViewDetails={handleViewDetails}
                            isConnected={isConnected}
                          />
                        ))}
                      </div>
                      <div className="mt-6 text-center">
                        <Button
                          variant="outline"
                          onClick={() => setActiveTab('proposals')}
                          className="gap-2"
                        >
                          View All Proposals
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="proposals" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-slate-900">All Proposals</h2>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{mockProposals.length} Total</Badge>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {mockProposals.filter(p => p.status === 'active').length} Active
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {mockProposals.map((proposal) => (
                      <ProposalCard
                        key={proposal.id}
                        proposal={proposal}
                        onVote={handleVote}
                        onViewDetails={handleViewDetails}
                        isConnected={isConnected}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="create" className="space-y-6">
                  <CreateProposalForm onSubmit={handleCreateProposal} />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function HomePage() {
  return (
    <ClientWalletProvider>
      <HomePageContent />
    </ClientWalletProvider>
  );
}