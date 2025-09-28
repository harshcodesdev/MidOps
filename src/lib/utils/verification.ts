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
  
  try {
    const stored = localStorage.getItem('midops-voter-verification');
    if (!stored) return null;
    
    const verificationData: VoterVerificationData = JSON.parse(stored);
    
    // Check if verification is for the current wallet address
    if (verificationData.walletAddress !== walletAddress) {
      return null;
    }
    
    // Check if verification is complete and not expired (valid for 30 days)
    if (verificationData.verificationComplete) {
      const verifiedDate = new Date(verificationData.verifiedAt);
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      
      if (verifiedDate > thirtyDaysAgo) {
        return verificationData;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error checking voter verification status:', error);
    return null;
  }
};

export const clearVoterVerification = (): void => {
  try {
    localStorage.removeItem('midops-voter-verification');
  } catch (error) {
    console.error('Error clearing voter verification:', error);
  }
};

export const isVoterVerified = (walletAddress?: string): boolean => {
  const verification = getVoterVerificationStatus(walletAddress);
  return verification?.verificationComplete === true;
};
