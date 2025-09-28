'use client';

import React from 'react';
import { RoleSelection } from '@/components/onboarding/role-selection';
import { VoterVerification } from '@/components/onboarding/voter-verification';
import { VoterDashboard } from '@/components/dashboard/voter-dashboard';
import { CreatorDashboard } from '@/components/dashboard/creator-dashboard';
import { useWallet } from '@/lib/wallet/wallet-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { isVoterVerified } from '@/lib/utils/verification';

function DashboardContent() {
  const [currentPage, setCurrentPage] = useState<'role-selection' | 'voter-verification' | 'voter-dashboard' | 'creator-dashboard'>('role-selection');
  const [, setSelectedRole] = useState<'voter' | 'creator' | null>(null);
  const { isConnected, walletInfo } = useWallet();
  const router = useRouter();

  // Redirect to onboarding if not connected
  useEffect(() => {
    if (!isConnected) {
      router.push('/onboarding');
    }
  }, [isConnected, router]);

  const handleRoleSelection = (role: 'voter' | 'creator') => {
    setSelectedRole(role);
    if (role === 'voter') {
      // Check if user is already verified
      if (isVoterVerified(walletInfo?.coinPublicKey)) {
        setCurrentPage('voter-dashboard');
      } else {
        setCurrentPage('voter-verification');
      }
    } else {
      setCurrentPage('creator-dashboard');
    }
  };

  const handleBackToRoleSelection = () => {
    setCurrentPage('role-selection');
    setSelectedRole(null);
  };

  const handleVoterVerificationComplete = () => {
    setCurrentPage('voter-dashboard');
  };

  const handleBackToVoterVerification = () => {
    setCurrentPage('voter-verification');
  };

  const handleBackToOnboarding = () => {
    router.push('/onboarding');
  };

  if (!isConnected) {
    return null; // Will redirect
  }

  // Show role selection page
  if (currentPage === 'role-selection') {
    return <RoleSelection onSelectRole={handleRoleSelection} onBack={handleBackToOnboarding} />;
  }

  // Show voter verification page
  if (currentPage === 'voter-verification') {
    return <VoterVerification onComplete={handleVoterVerificationComplete} onBack={handleBackToRoleSelection} />;
  }

  // Show voter dashboard
  if (currentPage === 'voter-dashboard') {
    return <VoterDashboard onBack={handleBackToVoterVerification} />;
  }

  // Show creator dashboard
  if (currentPage === 'creator-dashboard') {
    return <CreatorDashboard onBack={handleBackToRoleSelection} />;
  }

  return null;
}

export default function Dashboard() {
  return <DashboardContent />;
}
