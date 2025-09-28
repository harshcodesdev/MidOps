'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  Upload, 
  Camera, 
  CheckCircle, 
  Loader2,
  Eye,
  EyeOff,
  Lock,
  FileText,
  User,
  Clock,
  Database,
  Zap
} from 'lucide-react';
import { useWallet } from '@/lib/wallet/wallet-context';

interface VoterVerificationProps {
  onComplete: () => void;
  onBack: () => void;
}

interface VerificationData {
  documentType: string;
  documentNumber: string;
  country: string;
  age: string;
  citizenship: string;
  hasUploaded: boolean;
  zkProofGenerated: boolean;
  verificationComplete: boolean;
}

export const VoterVerification: React.FC<VoterVerificationProps> = ({
  onComplete,
  onBack,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationData, setVerificationData] = useState<VerificationData>({
    documentType: '',
    documentNumber: '',
    country: '',
    age: '',
    citizenship: '',
    hasUploaded: false,
    zkProofGenerated: false,
    verificationComplete: false,
  });
  const [showPrivacyDetails, setShowPrivacyDetails] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [zkProofHash, setZkProofHash] = useState<string>('');
  const [verificationCommitment, setVerificationCommitment] = useState<string>('');

  const { walletInfo } = useWallet();

  const steps = [
    {
      title: 'Identity Verification Required',
      description: 'Verify your identity to participate in governance voting',
      icon: User,
    },
    {
      title: 'Document Upload',
      description: 'Upload a government-issued ID for verification',
      icon: Upload,
    },
    {
      title: 'Zero-Knowledge Proof Generation',
      description: 'Generate privacy-preserving proof using Midnight Network',
      icon: Shield,
    },
    {
      title: 'Verification Complete',
      description: 'You are now verified to vote in governance',
      icon: CheckCircle,
    },
  ];

  const documentTypes = [
    { value: 'passport', label: 'Passport', icon: FileText },
    { value: 'drivers_license', label: 'Driver&apos;s License', icon: FileText },
    { value: 'national_id', label: 'National ID', icon: FileText },
    { value: 'other', label: 'Other Government ID', icon: FileText },
  ];

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'Other'
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleDocumentUpload = () => {
    setVerificationData(prev => ({ ...prev, hasUploaded: true }));
  };

  const handleGenerateZKProof = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate ZK proof generation using Midnight Network
      await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate proof generation time
      
      // Generate mock ZK proof hash and commitment
      const proofHash = `zk_proof_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      const commitment = `commit_${Date.now()}_${Math.random().toString(36).substring(7)}`;
      
      setZkProofHash(proofHash);
      setVerificationCommitment(commitment);
      setVerificationData(prev => ({ ...prev, zkProofGenerated: true }));
      
      // Store verification data in localStorage (in real app, this would be stored securely)
      localStorage.setItem('midops-voter-verification', JSON.stringify({
        ...verificationData,
        zkProofGenerated: true,
        zkProofHash: proofHash,
        verificationCommitment: commitment,
        verifiedAt: new Date().toISOString(),
        walletAddress: walletInfo?.coinPublicKey,
      }));
      
    } catch (error) {
      console.error('ZK proof generation failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleComplete = () => {
    setVerificationData(prev => ({ ...prev, verificationComplete: true }));
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Voter Identity Verification</h3>
              <p className="text-slate-600">
                To ensure legitimate participation in governance voting, we need to verify your identity 
                using zero-knowledge proofs powered by Midnight Network.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h4 className="font-semibold text-blue-900 mb-3">Why Verification is Required</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Prevents duplicate voting and ensures one vote per person</li>
                <li>• Maintains the integrity of governance decisions</li>
                <li>• Protects against Sybil attacks and manipulation</li>
                <li>• Your identity remains completely private through ZK proofs</li>
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Document Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {documentTypes.map((doc) => (
                    <button
                      key={doc.value}
                      onClick={() => setVerificationData(prev => ({ ...prev, documentType: doc.value }))}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        verificationData.documentType === doc.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <doc.icon className="h-5 w-5 mx-auto mb-2 text-slate-600" />
                      <span className="text-sm font-medium">{doc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Country of Issue</label>
                <select
                  value={verificationData.country}
                  onChange={(e) => setVerificationData(prev => ({ ...prev, country: e.target.value }))}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Age</label>
                  <input
                    type="number"
                    value={verificationData.age}
                    onChange={(e) => setVerificationData(prev => ({ ...prev, age: e.target.value }))}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Citizenship</label>
                  <input
                    type="text"
                    value={verificationData.citizenship}
                    onChange={(e) => setVerificationData(prev => ({ ...prev, citizenship: e.target.value }))}
                    className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter citizenship"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Upload Your Document</h3>
              <p className="text-slate-600">
                Upload a clear photo of your government-issued ID. This will be used to generate 
                your zero-knowledge proof on the Midnight Network.
              </p>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
              <Camera className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-slate-900 mb-2">Upload Document Photo</h4>
              <p className="text-slate-600 mb-4">
                Take a clear photo of your {verificationData.documentType.replace('_', ' ')} or upload from your device
              </p>
              <Button onClick={handleDocumentUpload} className="bg-blue-600 hover:bg-blue-700">
                <Upload className="h-4 w-4 mr-2" />
                Upload Document
              </Button>
            </div>

            {verificationData.hasUploaded && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4"
              >
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-green-800 font-medium">Document uploaded successfully!</span>
                </div>
              </motion.div>
            )}

            <div className="bg-slate-50 rounded-lg p-4">
              <h4 className="font-semibold text-slate-900 mb-2">Privacy Notice</h4>
              <p className="text-sm text-slate-600">
                Your document will be processed locally and only a cryptographic proof will be generated. 
                The actual document data is never stored on our servers or the blockchain.
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Generating Zero-Knowledge Proof</h3>
              <p className="text-slate-600">
                We&apos;re creating a privacy-preserving proof of your legitimacy using Midnight Network&apos;s 
                ZK proof system. Your personal data remains completely private.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-6">
                <h4 className="font-semibold text-slate-900 mb-3">Midnight Network ZK Proof Process</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-slate-700">Document verified and processed locally</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {isProcessing ? (
                      <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                    ) : verificationData.zkProofGenerated ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-slate-400" />
                    )}
                    <span className="text-sm text-slate-700">
                      {isProcessing ? 'Generating ZK proof on Midnight Network...' : 
                       verificationData.zkProofGenerated ? 'ZK proof generated successfully' : 
                       'Ready to generate ZK proof'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-slate-400" />
                    <span className="text-sm text-slate-500">Creating privacy commitment</span>
                  </div>
                </div>
              </div>

              {!verificationData.zkProofGenerated && !isProcessing && (
                <Button
                  onClick={handleGenerateZKProof}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Generate ZK Proof on Midnight Network
                </Button>
              )}

              {verificationData.zkProofGenerated && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
                  <h4 className="font-semibold text-emerald-900 mb-3">ZK Proof Generated Successfully</h4>
                  <div className="space-y-2 text-sm text-emerald-800">
                    <div className="flex justify-between">
                      <span>Proof Hash:</span>
                      <span className="font-mono text-xs">{zkProofHash}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Commitment:</span>
                      <span className="font-mono text-xs">{verificationCommitment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Network:</span>
                      <span className="text-emerald-600">Midnight Network</span>
                    </div>
                  </div>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPrivacyDetails(!showPrivacyDetails)}
                className="w-full justify-start gap-2"
              >
                {showPrivacyDetails ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showPrivacyDetails ? 'Hide' : 'Show'} Technical Details
              </Button>

              {showPrivacyDetails && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="bg-slate-100 rounded-lg p-4 space-y-2"
                >
                  <div className="text-xs text-slate-600 space-y-1">
                    <div className="flex justify-between">
                      <span>ZK Circuit:</span>
                      <span className="font-mono">identity_verification_v1</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Proof System:</span>
                      <span className="font-mono">PLONK</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Trusted Setup:</span>
                      <span className="font-mono">Midnight Ceremony</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Privacy Level:</span>
                      <span className="font-mono text-emerald-600">Maximum</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Verification Complete!</h3>
              <p className="text-slate-600">
                You are now verified to participate in governance voting with complete privacy protection.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h4 className="font-semibold text-green-900 mb-3">Verification Summary</h4>
              <div className="space-y-2 text-sm text-green-800">
                <div className="flex justify-between">
                  <span>Document Type:</span>
                  <span className="capitalize">{verificationData.documentType.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Country:</span>
                  <span>{verificationData.country}</span>
                </div>
                <div className="flex justify-between">
                  <span>Age Verified:</span>
                  <span>✓ {verificationData.age} years old</span>
                </div>
                <div className="flex justify-between">
                  <span>Privacy Level:</span>
                  <span className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    Maximum (ZK-Proof)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Network:</span>
                  <span className="flex items-center gap-1">
                    <Database className="h-3 w-3" />
                    Midnight Network
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-blue-900 mb-1">Your Privacy is Protected</h5>
                  <p className="text-sm text-blue-800">
                    Your personal information has been processed using zero-knowledge proofs on the Midnight Network. 
                    Only proof of legitimacy is stored, never your actual identity or document data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return verificationData.documentType && verificationData.country && verificationData.age && verificationData.citizenship;
      case 1:
        return verificationData.hasUploaded;
      case 2:
        return verificationData.zkProofGenerated;
      case 3:
        return true;
      default:
        return false;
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
                <h1 className="text-xl font-bold text-slate-900">Voter Verification</h1>
                <p className="text-sm text-slate-600">Identity verification with ZK proofs</p>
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
        <div className="max-w-3xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-700">
                Step {currentStep + 1} of {steps.length}
              </span>
              <span className="text-sm text-slate-500">
                {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
              </span>
            </div>
            <Progress 
              value={((currentStep + 1) / steps.length) * 100} 
              className="h-2"
            />
          </div>

          {/* Step Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-slate-900">
                {steps[currentStep].title}
              </h3>
              <p className="text-slate-600 text-sm">{steps[currentStep].description}</p>
            </div>

            {getStepContent()}
          </motion.div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
            >
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!canProceed() || isProcessing}
              className="bg-green-600 hover:bg-green-700"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : currentStep === steps.length - 1 ? (
                'Complete Verification'
              ) : (
                'Next'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
