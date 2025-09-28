'use client';

import React from 'react';
import { RoleSelection } from '@/components/onboarding/role-selection';
import { VoterDashboard } from '@/components/dashboard/voter-dashboard';
import { CreatorDashboard } from '@/components/dashboard/creator-dashboard';
import { useWallet } from '@/lib/wallet/wallet-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

function DashboardContent() {
  const [currentPage, setCurrentPage] = useState<'role-selection' | 'voter-dashboard' | 'creator-dashboard'>('role-selection');
  const [selectedRole, setSelectedRole] = useState<'voter' | 'creator' | null>(null);
  const { isConnected } = useWallet();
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
      setCurrentPage('voter-dashboard');
    } else {
      setCurrentPage('creator-dashboard');
    }
  };

  const handleBackToRoleSelection = () => {
    setCurrentPage('role-selection');
    setSelectedRole(null);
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

  // Show voter dashboard
  if (currentPage === 'voter-dashboard') {
    return <VoterDashboard onBack={handleBackToRoleSelection} />;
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
