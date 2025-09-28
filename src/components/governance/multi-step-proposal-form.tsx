'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  FileText, 
  Calendar, 
  Settings,
  Database,
  Shield,
  Zap,
  Users,
  Clock
} from 'lucide-react';
import { TransactionSigningDialog } from './transaction-signing-dialog';

interface ProposalData {
  title: string;
  description: string;
  category: string;
  duration: number;
  options: string[];
  visibility: 'public' | 'private';
  requirements: string[];
}

interface MultiStepProposalFormProps {
  onSubmit: (data: ProposalData) => Promise<void>;
  isSubmitting: boolean;
}

export const MultiStepProposalForm: React.FC<MultiStepProposalFormProps> = ({ 
  onSubmit, 
  isSubmitting 
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showSigningDialog, setShowSigningDialog] = useState(false);
  const [formData, setFormData] = useState<ProposalData>({
    title: '',
    description: '',
    category: '',
    duration: 7,
    options: ['For', 'Against'],
    visibility: 'public',
    requirements: [],
  });

  const steps = [
    {
      title: 'Basic Information',
      description: 'Provide the essential details for your proposal',
      icon: FileText,
    },
    {
      title: 'Configuration',
      description: 'Set up voting parameters and duration',
      icon: Settings,
    },
    {
      title: 'Privacy Settings',
      description: 'Configure privacy and access requirements',
      icon: Shield,
    },
    {
      title: 'Review & Deploy',
      description: 'Review your proposal and deploy to blockchain',
      icon: Database,
    },
  ];

  const categories = [
    'General',
    'Treasury',
    'Technical',
    'Community',
    'Partnership',
    'Governance',
    'Security',
    'Development',
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setShowSigningDialog(true);
  };

  const handleSigningSuccess = async (txId: string) => {
    try {
      await onSubmit(formData);
      setShowSigningDialog(false);
    } catch (error) {
      console.error('Form submission failed:', error);
    }
  };

  const handleSigningError = (error: string) => {
    console.error('Transaction signing failed:', error);
    setShowSigningDialog(false);
  };

  const updateFormData = (field: keyof ProposalData, value: string | number | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addOption = () => {
    if (formData.options.length < 5) {
      updateFormData('options', [...formData.options, '']);
    }
  };

  const removeOption = (index: number) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      updateFormData('options', newOptions);
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    updateFormData('options', newOptions);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            key="step-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-sm font-medium text-slate-700">
                  Proposal Title *
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => updateFormData('title', e.target.value)}
                  placeholder="Enter a clear, descriptive title for your proposal"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                  Description *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  placeholder="Provide a detailed description of your proposal, including background, rationale, and expected outcomes"
                  rows={6}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="category" className="text-sm font-medium text-slate-700">
                  Category *
                </Label>
                <Select value={formData.category} onValueChange={(value) => updateFormData('category', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div>
                <Label htmlFor="duration" className="text-sm font-medium text-slate-700">
                  Voting Duration (days) *
                </Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  max="30"
                  value={formData.duration}
                  onChange={(e) => updateFormData('duration', parseInt(e.target.value) || 7)}
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">
                  How long should voting be open? (1-30 days)
                </p>
              </div>

              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Voting Options *
                </Label>
                <div className="space-y-2 mt-1">
                  {formData.options.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                        className="flex-1"
                      />
                      {formData.options.length > 2 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeOption(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  ))}
                  {formData.options.length < 5 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addOption}
                      className="w-full"
                    >
                      Add Option
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Visibility *
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-1">
                  <Card 
                    className={`cursor-pointer transition-all ${
                      formData.visibility === 'public' 
                        ? 'border-green-300 bg-green-50' 
                        : 'border-slate-200 hover:border-green-200'
                    }`}
                    onClick={() => updateFormData('visibility', 'public')}
                  >
                    <CardContent className="p-4 text-center">
                      <Users className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <h3 className="font-semibold text-slate-900">Public</h3>
                      <p className="text-xs text-slate-600">Visible to everyone</p>
                    </CardContent>
                  </Card>
                  <Card 
                    className={`cursor-pointer transition-all ${
                      formData.visibility === 'private' 
                        ? 'border-green-300 bg-green-50' 
                        : 'border-slate-200 hover:border-green-200'
                    }`}
                    onClick={() => updateFormData('visibility', 'private')}
                  >
                    <CardContent className="p-4 text-center">
                      <Shield className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <h3 className="font-semibold text-slate-900">Private</h3>
                      <p className="text-xs text-slate-600">Invite-only access</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span className="font-semibold text-green-800">Privacy Features</span>
                </div>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• All votes are encrypted using zero-knowledge proofs</li>
                  <li>• Voter identities remain completely anonymous</li>
                  <li>• Only vote counts are visible on the blockchain</li>
                  <li>• Results are verifiable but private</li>
                </ul>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-green-600" />
                    Blockchain Deployment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="h-4 w-4 text-green-600" />
                      <span className="font-semibold text-green-800">Smart Contract Details</span>
                    </div>
                    <div className="space-y-2 text-sm text-green-700">
                      <div className="flex justify-between">
                        <span>Network:</span>
                        <span className="font-mono">Midnight Testnet</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Contract Type:</span>
                        <span className="font-mono">Governance Poll</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Privacy Level:</span>
                        <span className="font-mono">High (ZK-Proof)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-900">Proposal Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Title:</span>
                        <span className="font-medium">{formData.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Category:</span>
                        <Badge variant="outline">{formData.category}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Duration:</span>
                        <span className="font-medium">{formData.duration} days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Options:</span>
                        <span className="font-medium">{formData.options.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Visibility:</span>
                        <Badge className={formData.visibility === 'public' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}>
                          {formData.visibility}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6">
      {/* Progress Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              {React.createElement(steps[currentStep].icon, { className: "h-4 w-4 sm:h-5 sm:w-5 text-green-600" })}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {steps[currentStep].title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">{steps[currentStep].description}</p>
            </div>
          </div>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 self-start sm:self-auto">
            Step {currentStep + 1} of {steps.length}
          </Badge>
        </div>
        <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
      </div>

      {/* Step Content */}
      <Card className="border-green-200">
        <CardContent className="p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            {renderStepContent()}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 mt-6 sm:mt-8">
        <Button
          onClick={handlePrevious}
          disabled={currentStep === 0}
          variant="outline"
          className="px-4 sm:px-6 w-auto order-2 sm:order-1"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {currentStep === steps.length - 1 ? (
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !formData.title || !formData.description || !formData.category}
            className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 w-auto order-1 sm:order-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Deploying...
              </>
            ) : (
              <>
                <Database className="h-4 w-4 mr-2" />
                Deploy to Blockchain
              </>
            )}
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            disabled={
              (currentStep === 0 && (!formData.title || !formData.description || !formData.category)) ||
              (currentStep === 1 && formData.options.some(opt => !opt.trim()))
            }
            className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 w-auto order-1 sm:order-2"
          >
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>

      {/* Transaction Signing Dialog */}
      <TransactionSigningDialog
        isOpen={showSigningDialog}
        onClose={() => setShowSigningDialog(false)}
        onSuccess={handleSigningSuccess}
        onError={handleSigningError}
        transactionType="create-poll"
        transactionData={{
          title: formData.title,
          description: formData.description,
          category: formData.category,
          duration: formData.duration,
        }}
      />
    </div>
  );
};
