'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, CheckCircle, XCircle, Clock, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { formatDistanceToNow } from 'date-fns';

export interface Proposal {
  id: string;
  title: string;
  description: string;
  creator: string;
  status: 'active' | 'passed' | 'rejected' | 'pending';
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  endDate: Date;
  createdAt: Date;
  category: string;
}

interface ProposalCardProps {
  proposal: Proposal;
  onVote?: (proposalId: string, vote: 'for' | 'against') => void;
  onViewDetails?: (proposalId: string) => void;
  userHasVoted?: boolean;
  isConnected?: boolean;
}

export const ProposalCard: React.FC<ProposalCardProps> = ({
  proposal,
  onVote,
  onViewDetails,
  userHasVoted = false,
  isConnected = false,
}) => {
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

  const votePercentage = proposal.totalVotes > 0 
    ? (proposal.votesFor / proposal.totalVotes) * 100 
    : 0;

  const isActive = proposal.status === 'active';
  const timeRemaining = formatDistanceToNow(proposal.endDate, { addSuffix: true });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="border-slate-200 hover:border-slate-300 transition-colors">
        <CardHeader className="pb-3">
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
              <CardTitle className="text-lg font-semibold text-slate-900 leading-tight">
                {proposal.title}
              </CardTitle>
            </div>
          </div>
          <p className="text-sm text-slate-600 line-clamp-2 mt-2">
            {proposal.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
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

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-700 font-medium">Voting Results</span>
              <span className="text-slate-600">
                {proposal.votesFor} for, {proposal.votesAgainst} against
              </span>
            </div>
            
            <div className="space-y-2">
              <Progress value={votePercentage} className="h-2" />
              <div className="flex justify-between text-xs text-slate-500">
                <span>For: {votePercentage.toFixed(1)}%</span>
                <span>Against: {(100 - votePercentage).toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-500">
              Created by {proposal.creator.slice(0, 8)}...{proposal.creator.slice(-4)}
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetails?.(proposal.id)}
                className="h-8"
              >
                <Eye className="h-3 w-3 mr-1" />
                Details
              </Button>
              
              {isActive && isConnected && !userHasVoted && (
                <div className="flex items-center gap-1">
                  <Button
                    size="sm"
                    onClick={() => onVote?.(proposal.id, 'for')}
                    className="h-8 bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    For
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onVote?.(proposal.id, 'against')}
                    className="h-8 text-red-600 border-red-200 hover:bg-red-50"
                  >
                    <XCircle className="h-3 w-3 mr-1" />
                    Against
                  </Button>
                </div>
              )}
              
              {userHasVoted && (
                <Badge variant="outline" className="text-xs bg-slate-50">
                  Voted
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
