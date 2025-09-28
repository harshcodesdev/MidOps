'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Proposal {
  id: string;
  title: string;
  description: string;
  creator: string;
  status: 'active' | 'passed' | 'rejected' | 'expired';
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  endDate: Date;
  createdAt: Date;
  category: string;
  userVotes?: { [walletAddress: string]: 'for' | 'against' };
}

export interface Vote {
  id: string;
  proposalId: string;
  voterAddress: string;
  vote: 'for' | 'against';
  timestamp: Date;
  signature: string;
  metadata: {
    privacyLevel: 'public' | 'private';
    zkProof: string;
    commitment: string;
  };
}

export interface Stats {
  totalProposals: number;
  activeProposals: number;
  totalVotes: number;
  participationRate: number;
  userVotes: number;
  userProposals: number;
}

interface ProposalStore {
  proposals: Proposal[];
  votes: Vote[];
  addProposal: (proposal: Omit<Proposal, 'id' | 'createdAt' | 'votesFor' | 'votesAgainst' | 'totalVotes' | 'userVotes'>) => string;
  updateProposal: (id: string, updates: Partial<Proposal>) => void;
  addVote: (vote: Omit<Vote, 'id' | 'timestamp' | 'signature' | 'metadata'>) => string;
  getProposal: (id: string) => Proposal | undefined;
  getUserVotes: (walletAddress: string) => Vote[];
  getStats: () => Stats;
  getActiveProposals: () => Proposal[];
  hasUserVoted: (proposalId: string, walletAddress: string) => boolean;
  getUserVote: (proposalId: string, walletAddress: string) => 'for' | 'against' | null;
}

// Helper function to ensure dates are properly converted
const ensureDateObjects = (proposals: Proposal[]): Proposal[] => {
  return proposals.map(proposal => ({
    ...proposal,
    endDate: new Date(proposal.endDate),
    createdAt: new Date(proposal.createdAt),
  }));
};

export const useProposalStore = create<ProposalStore>()(
  persist(
    (set, get) => ({
      proposals: [],
      votes: [],

      addProposal: (proposalData) => {
        const id = `proposal_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        const proposal: Proposal = {
          ...proposalData,
          id,
          createdAt: new Date(),
          endDate: new Date(proposalData.endDate), // Ensure it's a Date object
          votesFor: 0,
          votesAgainst: 0,
          totalVotes: 0,
          userVotes: {},
        };
        
        set((state) => ({
          proposals: [...state.proposals, proposal],
        }));
        
        return id;
      },

      updateProposal: (id, updates) => {
        set((state) => ({
          proposals: state.proposals.map((proposal) =>
            proposal.id === id ? { ...proposal, ...updates } : proposal
          ),
        }));
      },

      addVote: (voteData) => {
        const id = `vote_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        const vote: Vote = {
          ...voteData,
          id,
          timestamp: new Date(),
          signature: `0x${Math.random().toString(16).substring(2, 66)}`, // Simulated signature
          metadata: {
            privacyLevel: 'private',
            zkProof: `zkp_${Math.random().toString(36).substring(7)}`,
            commitment: `commit_${Math.random().toString(36).substring(7)}`,
          },
        };

        set((state) => {
          const newVotes = [...state.votes, vote];
          
          // Update proposal vote counts
          const updatedProposals = state.proposals.map((proposal) => {
            if (proposal.id === voteData.proposalId) {
              const votesFor = newVotes.filter(v => v.proposalId === proposal.id && v.vote === 'for').length;
              const votesAgainst = newVotes.filter(v => v.proposalId === proposal.id && v.vote === 'against').length;
              
              return {
                ...proposal,
                votesFor,
                votesAgainst,
                totalVotes: votesFor + votesAgainst,
                userVotes: {
                  ...proposal.userVotes,
                  [voteData.voterAddress]: voteData.vote,
                },
              };
            }
            return proposal;
          });

          return {
            votes: newVotes,
            proposals: updatedProposals,
          };
        });

        return id;
      },

      getProposal: (id) => {
        return get().proposals.find((proposal) => proposal.id === id);
      },

      getUserVotes: (walletAddress) => {
        return get().votes.filter((vote) => vote.voterAddress === walletAddress);
      },

      getStats: () => {
        const { proposals, votes } = get();
        const totalProposals = proposals.length;
        const activeProposals = proposals.filter(p => p.status === 'active').length;
        const totalVotes = votes.length;
        const participationRate = totalProposals > 0 ? Math.round((totalVotes / (totalProposals * 10)) * 100) : 0; // Simulate participation rate
        
        return {
          totalProposals,
          activeProposals,
          totalVotes,
          participationRate: Math.min(participationRate, 100),
          userVotes: 0, // Will be calculated per user
          userProposals: 0, // Will be calculated per user
        };
      },

      getActiveProposals: () => {
        return get().proposals.filter((proposal) => proposal.status === 'active');
      },

      hasUserVoted: (proposalId, walletAddress) => {
        return get().votes.some(
          (vote) => vote.proposalId === proposalId && vote.voterAddress === walletAddress
        );
      },

      getUserVote: (proposalId, walletAddress) => {
        const vote = get().votes.find(
          (vote) => vote.proposalId === proposalId && vote.voterAddress === walletAddress
        );
        return vote ? vote.vote : null;
      },
    }),
    {
      name: 'midops-proposals',
      partialize: (state) => ({
        proposals: state.proposals,
        votes: state.votes,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // Ensure all dates are properly converted when rehydrating from localStorage
          state.proposals = ensureDateObjects(state.proposals);
          state.votes = state.votes.map(vote => ({
            ...vote,
            timestamp: new Date(vote.timestamp),
          }));
        }
      },
    }
  )
);
