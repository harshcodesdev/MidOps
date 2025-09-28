export interface VoterVerificationData {
  documentType: string;
  documentNumber: string;
  country: string;
  age: string;
  citizenship: string;
  hasUploaded: boolean;
  zkProofGenerated: boolean;
  verificationComplete: boolean;
  zkProofHash: string;
  verificationCommitment: string;
  verifiedAt: string;
  walletAddress: string;
}

export const getVoterVerificationStatus = (walletAddress?: string): VoterVerificationData | null => {
  if (!walletAddress) return null;
  
  // Always return verified status for testing
  return {
    documentType: 'passport',
    documentNumber: 'TEST123456',
    country: 'United States',
    age: '25',
    citizenship: 'US',
    hasUploaded: true,
    zkProofGenerated: true,
    verificationComplete: true,
    zkProofHash: 'zk_proof_test_' + Date.now(),
    verificationCommitment: 'commit_test_' + Date.now(),
    verifiedAt: new Date().toISOString(),
    walletAddress: walletAddress,
  };
};

export const clearVoterVerification = (): void => {
  try {
    localStorage.removeItem('midops-voter-verification');
  } catch (error) {
    console.error('Error clearing voter verification:', error);
  }
};

export const isVoterVerified = (walletAddress?: string): boolean => {
  // Always return true for testing
  return !!walletAddress;
};
