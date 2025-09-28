'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Vote, 
  Plus, 
  ArrowRight, 
  Users, 
  Shield,
  Database,
  Zap,
  CheckCircle
} from 'lucide-react';

interface RoleSelectionProps {
  onSelectRole: (role: 'voter' | 'creator') => void;
  onBack: () => void;
}

export const RoleSelection: React.FC<RoleSelectionProps> = ({ onSelectRole, onBack }) => {
  const [selectedRole, setSelectedRole] = useState<'voter' | 'creator' | null>(null);

  const roles = [
    {
      id: 'voter' as const,
      title: 'Voter',
      description: 'Participate in community governance',
      icon: Vote,
      features: [
        'Cast votes on governance proposals',
        'Identity verification with ZK proofs',
        'View voting history and analytics',
        'Track proposal outcomes',
        'Participate in community discussions',
      ],
      color: 'green',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      hoverColor: 'hover:border-green-300',
    },
    {
      id: 'creator' as const,
      title: 'Creator',
      description: 'Create and manage governance polls',
      icon: Plus,
      features: [
        'Deploy smart contracts for polls',
        'Manage poll settings and duration',
        'View real-time voting analytics',
        'Control poll visibility and access',
      ],
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      hoverColor: 'hover:border-emerald-300',
    },
  ];

  const handleContinue = () => {
    if (selectedRole) {
      onSelectRole(selectedRole);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-green-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">MIDOPS</h1>
                <p className="text-sm text-slate-600">Choose Your Role</p>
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

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              How would you like to participate?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose your role to access the appropriate dashboard and features. 
              Voters will need to complete identity verification with zero-knowledge proofs.
              You can always switch roles later.
            </p>
          </motion.div>

          {/* Role Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {roles.map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group"
              >
                <Card 
                  className={`cursor-pointer transition-all duration-300 ${
                    selectedRole === role.id 
                      ? `${role.borderColor} border-2 shadow-lg scale-105` 
                      : `${role.borderColor} ${role.hoverColor} hover:shadow-lg hover:scale-102`
                  }`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 ${role.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      {React.createElement(role.icon, { className: `h-8 w-8 text-${role.color}-600` })}
                    </div>
                    <CardTitle className="text-2xl font-bold text-slate-900">
                      {role.title}
                    </CardTitle>
                    <p className="text-slate-600">
                      {role.description}
                    </p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {role.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: 0.1 + featureIndex * 0.05 }}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle className={`h-5 w-5 text-${role.color}-600 flex-shrink-0`} />
                          <span className="text-sm text-slate-700">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {selectedRole === role.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-4"
                      >
                        <Badge className={`bg-${role.color}-100 text-${role.color}-800 border-${role.color}-200`}>
                          Selected
                        </Badge>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="text-center mb-20 mt-10"
          >
            <Button
              onClick={handleContinue}
              disabled={!selectedRole}
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Dashboard
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            
            {!selectedRole && (
              <p className="text-sm text-slate-500 mt-2">
                Please select a role to continue
              </p>
            )}
          </motion.div>

          {/* Blockchain Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mb-8"
          >
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Database className="h-6 w-6 text-slate-600" />
                <h3 className="text-xl font-semibold text-slate-900">
                  Powered by Midnight Network
                </h3>
              </div>
              <p className="text-slate-600 max-w-2xl mx-auto mb-6">
                All governance activities are secured by smart contracts deployed on the 
                Midnight Network (Cardano). Your actions are recorded on the blockchain 
                while maintaining complete privacy through zero-knowledge proofs.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center justify-center gap-2 text-slate-600">
                  <Shield className="h-4 w-4" />
                  <span>Privacy Protected</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-slate-600">
                  <Zap className="h-4 w-4" />
                  <span>Instant Verification</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-slate-600">
                  <Users className="h-4 w-4" />
                  <span>Decentralized</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Continue Button */}
          
        </div>
      </div>
    </div>
  );
};
