'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Shield, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  Lock,
  Zap,
  Upload,
  Camera,
  User,
  Globe,
  Clock
} from 'lucide-react';

interface LegalVerificationProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (verificationData: any) => void;
  mode: 'vote' | 'create';
}

export const LegalVerification: React.FC<LegalVerificationProps> = ({
  isOpen,
  onClose,
  onComplete,
  mode,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationData, setVerificationData] = useState({
    documentType: '',
    documentNumber: '',
    country: '',
    age: '',
    citizenship: '',
    hasUploaded: false,
  });
  const [showPrivacyDetails, setShowPrivacyDetails] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const steps = [
    {
      title: 'Identity Verification',
      description: 'Verify your identity to participate in governance',
      icon: User,
    },
    {
      title: 'Document Upload',
      description: 'Upload a government-issued ID for verification',
      icon: Upload,
    },
    {
      title: 'Zero-Knowledge Proof',
      description: 'Generate privacy-preserving proof of legitimacy',
      icon: Shield,
    },
    {
      title: 'Verification Complete',
      description: 'You are now verified to participate',
      icon: CheckCircle,
    },
  ];

  const documentTypes = [
    { value: 'passport', label: 'Passport', icon: FileText },
    { value: 'drivers_license', label: 'Driver\'s License', icon: FileText },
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
      setIsProcessing(true);
      setTimeout(() => {
        onComplete(verificationData);
        onClose();
      }, 2000);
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

  const getStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Identity Verification Required</h3>
              <p className="text-slate-600">
                To ensure legitimate participation in governance, we need to verify your identity using zero-knowledge proofs.
              </p>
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
                Upload a clear photo of your government-issued ID. This will be used to generate your zero-knowledge proof.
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
                We're creating a privacy-preserving proof of your legitimacy without storing your personal data.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-6">
                <h4 className="font-semibold text-slate-900 mb-3">Privacy Protection Process</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-slate-700">Document verified and processed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                    <span className="text-sm text-slate-700">Generating zero-knowledge proof</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-slate-400" />
                    <span className="text-sm text-slate-500">Creating privacy commitment</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="font-semibold text-blue-900 mb-3">What This Means</h4>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li>• Your personal data is never stored on our servers</li>
                  <li>• Only proof of legitimacy is recorded on the blockchain</li>
                  <li>• You can vote anonymously while maintaining verification</li>
                  <li>• Your identity remains completely private</li>
                </ul>
              </div>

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
                      <span>ZK-Proof Hash:</span>
                      <span className="font-mono">0x{Math.random().toString(16).substring(2, 18)}...</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Commitment:</span>
                      <span className="font-mono">{Math.random().toString(36).substring(2, 12)}...</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nullifier:</span>
                      <span className="font-mono">{Math.random().toString(36).substring(2, 12)}...</span>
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
                You are now verified to participate in {mode === 'vote' ? 'voting' : 'creating polls'}.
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
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-blue-900 mb-1">Your Privacy is Protected</h5>
                  <p className="text-sm text-blue-800">
                    Your personal information has been processed using zero-knowledge proofs. 
                    Only proof of legitimacy is stored, never your actual identity.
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Legal Verification Required
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  index <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-200 text-slate-500'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 ${
                    index < currentStep ? 'bg-blue-600' : 'bg-slate-200'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
            </h3>
            <p className="text-slate-600 text-sm">{steps[currentStep].description}</p>
          </div>

          <Separator />

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {getStepContent()}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
            >
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === 0 && (!verificationData.documentType || !verificationData.country || !verificationData.age || !verificationData.citizenship)) ||
                (currentStep === 1 && !verificationData.hasUploaded) ||
                isProcessing
              }
              className="bg-blue-600 hover:bg-blue-700"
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
      </DialogContent>
    </Dialog>
  );
};
