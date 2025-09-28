'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Vote, CheckCircle, Clock, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface StatsData {
  totalProposals: number;
  activeProposals: number;
  totalVotes: number;
  participationRate: number;
  userVotes: number;
  userProposals: number;
}

interface StatsOverviewProps {
  stats: StatsData;
  isConnected: boolean;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ stats, isConnected }) => {
  const statCards = [
    {
      title: 'Total Proposals',
      value: stats.totalProposals,
      icon: BarChart3,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      title: 'Active Proposals',
      value: stats.activeProposals,
      icon: Clock,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
    },
    {
      title: 'Total Votes Cast',
      value: stats.totalVotes,
      icon: Vote,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    {
      title: 'Participation Rate',
      value: `${stats.participationRate}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
  ];

  const userStats = [
    {
      title: 'Your Votes',
      value: stats.userVotes,
      icon: CheckCircle,
      color: 'text-emerald-600',
    },
    {
      title: 'Your Proposals',
      value: stats.userProposals,
      icon: Users,
      color: 'text-blue-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className={`border ${stat.borderColor} ${stat.bgColor}/30`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-slate-900">
                      {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
                    </p>
                  </div>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {isConnected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <Card className="border-slate-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Your Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userStats.map((stat, index) => (
                  <div key={stat.title} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      <span className="text-sm font-medium text-slate-700">
                        {stat.title}
                      </span>
                    </div>
                    <Badge variant="outline" className="font-semibold">
                      {stat.value}
                    </Badge>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-blue-800">
                  <CheckCircle className="h-4 w-4" />
                  <span className="font-medium">Privacy Protected</span>
                </div>
                <p className="text-xs text-blue-700 mt-1">
                  Your voting history is protected by zero-knowledge proofs. Only you can see your individual votes.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};
