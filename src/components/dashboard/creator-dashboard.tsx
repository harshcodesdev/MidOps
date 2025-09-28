'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  FileText, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Calendar,
  Users,
  ArrowRight,
  Database,
  Zap,
  Shield,
  BarChart3,
  Settings
} from 'lucide-react';
import { MultiStepProposalForm } from '@/components/governance/multi-step-proposal-form';
import { useProposalStore } from '@/lib/data/proposal-store';
import { useWallet } from '@/lib/wallet/wallet-context';
import { toast } from 'sonner';

interface CreatorDashboardProps {
  onBack: () => void;
}

export const CreatorDashboard: React.FC<CreatorDashboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('create');
  const [isCreating, setIsCreating] = useState(false);

  const { walletInfo, connect, disconnect } = useWallet();
  const { 
    proposals, 
    addProposal, 
    getStats
  } = useProposalStore();

  const stats = getStats();
  const userProposals = proposals.filter(p => p.creator === walletInfo?.coinPublicKey);

  const handleCreateProposal = async (data: any) => {
    if (!walletInfo) {
      toast.error('Please connect your wallet to create a proposal');
      return;
    }

    setIsCreating(true);
    try {
      // Simulate smart contract deployment
      const contractAddress = `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;
      
      // Simulate wallet transaction
      await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate network delay
      const txId = `tx_proposal_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      // Add proposal to store
      const proposalId = addProposal({
        title: data.title,
        description: data.description,
        creator: walletInfo.coinPublicKey,
        status: 'active',
        endDate: new Date(Date.now() + (data.duration || 7) * 24 * 60 * 60 * 1000),
        category: data.category || 'General',
      });
      
      toast.success(`Poll deployed successfully! Contract: ${contractAddress.slice(0, 8)}...`);
      console.log('Poll created with transaction:', txId);
      console.log('Smart contract deployed at:', contractAddress);
    } catch (error) {
      console.error('Create proposal failed:', error);
      throw new Error(error instanceof Error ? error.message : 'Failed to create proposal');
    } finally {
      setIsCreating(false);
    }
  };

  const getCreatorStats = () => {
    const totalProposals = userProposals.length;
    const activeProposals = userProposals.filter(p => p.status === 'active').length;
    const passedProposals = userProposals.filter(p => p.status === 'passed').length;
    const totalVotes = userProposals.reduce((sum, p) => sum + p.totalVotes, 0);

    return { totalProposals, activeProposals, passedProposals, totalVotes };
  };

  const creatorStats = getCreatorStats();

  const getStatusColor = (status: string) => {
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

  const getStatusIcon = (status: string) => {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-green-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Plus className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Creator Dashboard</h1>
                <p className="text-sm text-slate-600">Create and manage polls</p>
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
          <Card className="border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Polls</p>
                  <p className="text-2xl font-bold text-slate-900">{creatorStats.totalProposals}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Active Polls</p>
                  <p className="text-2xl font-bold text-slate-900">{creatorStats.activeProposals}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Passed Polls</p>
                  <p className="text-2xl font-bold text-slate-900">{creatorStats.passedProposals}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Total Votes</p>
                  <p className="text-2xl font-bold text-slate-900">{creatorStats.totalVotes}</p>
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
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-slate-100">
                <TabsTrigger value="create">Create Poll</TabsTrigger>
                <TabsTrigger value="manage">My Polls</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="create" className="space-y-6 mt-6">
                {/* <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Deploy a New Poll</h2>
                  <p className="text-slate-600 max-w-2xl mx-auto">
                    Create a governance poll that will be deployed as a smart contract on the Midnight Network. 
                    Your poll will be secured by blockchain technology and protected by zero-knowledge proofs.
                  </p>
                </div> */}

                

                <MultiStepProposalForm 
                  onSubmit={handleCreateProposal} 
                  isSubmitting={isCreating}
                />
                <Card className="border-emerald-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-emerald-600" />
                      Smart Contract Deployment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="h-4 w-4 text-emerald-600" />
                        <span className="font-semibold text-emerald-800">Blockchain Security</span>
                      </div>
                      <p className="text-sm text-emerald-700">
                        Your poll will be deployed as a smart contract on the Midnight Network (Cardano), 
                        ensuring immutability and transparency while maintaining voter privacy.
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Zap className="h-4 w-4" />
                        <span>Zero-Knowledge Proofs</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Database className="h-4 w-4" />
                        <span>Immutable Storage</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Shield className="h-4 w-4" />
                        <span>Privacy Protected</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Users className="h-4 w-4" />
                        <span>Decentralized</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="manage" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">My Polls</h2>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    {userProposals.length} Total
                  </Badge>
                </div>
                
                <div className="space-y-4">
                  {userProposals.map((proposal) => (
                    <Card key={proposal.id} className="border-emerald-200 hover:border-emerald-300 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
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
                            <h3 className="text-lg font-semibold text-slate-900 mb-2">
                              {proposal.title}
                            </h3>
                            <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                              {proposal.description}
                            </p>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center gap-2 text-slate-600">
                                <Calendar className="h-4 w-4" />
                                <span>Ends {new Date(proposal.endDate).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-600">
                                <Users className="h-4 w-4" />
                                <span>{proposal.totalVotes} votes</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 ml-4">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toast.info(`Viewing details for ${proposal.title}`)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toast.info(`Managing ${proposal.title}`)}
                            >
                              <Settings className="h-3 w-3 mr-1" />
                              Manage
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {userProposals.length === 0 && (
                    <Card className="border-emerald-200">
                      <CardContent className="p-12 text-center">
                        <FileText className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">No Polls Created Yet</h3>
                        <p className="text-slate-600 mb-4">Start by creating your first governance poll.</p>
                        <Button 
                          onClick={() => setActiveTab('create')}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Create Your First Poll
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">Poll Analytics</h2>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    Real-time Data
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-emerald-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-emerald-600" />
                        Engagement Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-slate-900">{creatorStats.totalVotes}</p>
                        <p className="text-sm text-slate-600">Total Votes Received</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Average Votes per Poll:</span>
                          <span className="font-semibold">
                            {creatorStats.totalProposals > 0 
                              ? (creatorStats.totalVotes / creatorStats.totalProposals).toFixed(1)
                              : '0'
                            }
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Success Rate:</span>
                          <span className="font-semibold text-green-600">
                            {creatorStats.totalProposals > 0 
                              ? ((creatorStats.passedProposals / creatorStats.totalProposals) * 100).toFixed(1)
                              : '0'
                            }%
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-emerald-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-emerald-600" />
                        Performance Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Active Polls:</span>
                          <Badge className="bg-blue-100 text-blue-800">
                            {creatorStats.activeProposals}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Passed Polls:</span>
                          <Badge className="bg-green-100 text-green-800">
                            {creatorStats.passedProposals}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Total Polls:</span>
                          <Badge variant="outline">
                            {creatorStats.totalProposals}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Blockchain Info */}
            <Card className="border-emerald-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Database className="h-5 w-5 text-emerald-600" />
                  Blockchain Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Network:</span>
                    <span className="text-emerald-600 font-semibold">Midnight Testnet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Status:</span>
                    <span className="text-green-600 font-semibold">Connected</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Address:</span>
                    <span className="font-mono text-xs">
                      {walletInfo?.coinPublicKey.slice(0, 8)}...{walletInfo?.coinPublicKey.slice(-6)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-emerald-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start bg-emerald-600 hover:bg-emerald-700 text-white"
                  onClick={() => setActiveTab('create')}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Poll
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  onClick={() => setActiveTab('manage')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Manage Polls
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  onClick={() => setActiveTab('analytics')}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
