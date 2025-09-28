import { type Proposal } from './proposal-store';

export const sampleProposals: Omit<Proposal, 'id' | 'createdAt' | 'votesFor' | 'votesAgainst' | 'totalVotes' | 'userVotes'>[] = [
  {
    title: 'Implement Privacy-Enhanced Treasury Management',
    description: 'Proposal to upgrade the treasury management system with enhanced privacy features using zero-knowledge proofs for transaction validation while maintaining transparency for governance decisions.',
    creator: '0x1234567890abcdef1234567890abcdef12345678',
    status: 'active',
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    category: 'Treasury',
  },
  {
    title: 'Community Grant Program for Privacy Tools',
    description: 'Establish a quarterly grant program to fund development of privacy-preserving tools and applications built on Midnight Network, with a budget allocation of 100,000 DUST tokens.',
    creator: '0xabcdef1234567890abcdef1234567890abcdef12',
    status: 'active',
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    category: 'Community',
  },
  {
    title: 'Protocol Upgrade: Enhanced ZK-SNARK Integration',
    description: 'Technical proposal to integrate the latest ZK-SNARK improvements for better performance and reduced proof generation time in smart contract execution.',
    creator: '0x9876543210fedcba9876543210fedcba98765432',
    status: 'passed',
    endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    category: 'Technical',
  },
  {
    title: 'Implement Cross-Chain Privacy Bridges',
    description: 'Develop and deploy privacy-preserving bridges to enable secure cross-chain transactions while maintaining user anonymity and data protection across different blockchain networks.',
    creator: '0x456789abcdef123456789abcdef123456789abcde',
    status: 'rejected',
    endDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    category: 'Technical',
  },
  {
    title: 'Privacy-First NFT Marketplace',
    description: 'Create a decentralized NFT marketplace on Midnight Network that ensures complete privacy for both buyers and sellers, with zero-knowledge proof verification of ownership.',
    creator: '0x789abcdef123456789abcdef123456789abcdef12',
    status: 'active',
    endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    category: 'Community',
  },
  {
    title: 'Decentralized Identity Management System',
    description: 'Implement a privacy-preserving identity management system that allows users to prove their identity without revealing personal information using advanced cryptographic techniques.',
    creator: '0x321fedcba987654321fedcba987654321fedcba98',
    status: 'active',
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    category: 'Technical',
  },
];

export const initializeSampleData = (addProposal: (proposal: Omit<Proposal, 'id' | 'createdAt' | 'votesFor' | 'votesAgainst' | 'totalVotes' | 'userVotes'>) => string) => {
  // Only add sample data if no proposals exist
  const existingProposals = localStorage.getItem('midops-proposals');
  if (!existingProposals || JSON.parse(existingProposals).state?.proposals?.length === 0) {
    sampleProposals.forEach(proposal => {
      addProposal({
        ...proposal,
        endDate: new Date(proposal.endDate), // Ensure it's a Date object
      });
    });
  }
};
