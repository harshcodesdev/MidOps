'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, FileText, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useSimpleIsConnected } from '@/lib/store/simple-wallet-store';
import { toast } from 'sonner';

interface CreateProposalFormData {
  title: string;
  description: string;
  category: string;
  duration: number; // in days
}

interface CreateProposalFormProps {
  onSubmit?: (data: CreateProposalFormData) => Promise<void>;
  isSubmitting?: boolean;
}

const CATEGORIES = [
  'Treasury',
  'Protocol',
  'Governance',
  'Community',
  'Technical',
  'Partnership',
];

export const CreateProposalForm: React.FC<CreateProposalFormProps> = ({
  onSubmit,
  isSubmitting = false,
}) => {
  const isConnected = useSimpleIsConnected();
  const [formData, setFormData] = React.useState<CreateProposalFormData>({
    title: '',
    description: '',
    category: '',
    duration: 7,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!formData.title.trim() || !formData.description.trim() || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.title.length < 10) {
      toast.error('Title must be at least 10 characters long');
      return;
    }

    if (formData.description.length < 50) {
      toast.error('Description must be at least 50 characters long');
      return;
    }

    try {
      await onSubmit?.(formData);
      // Reset form on success
      setFormData({
        title: '',
        description: '',
        category: '',
        duration: 7,
      });
      toast.success('Proposal created successfully!');
    } catch (error) {
      toast.error('Failed to create proposal');
    }
  };

  const handleInputChange = (field: keyof CreateProposalFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl font-semibold text-slate-900">
            <Plus className="h-5 w-5" />
            Create New Proposal
          </CardTitle>
          <p className="text-sm text-slate-600">
            Submit a proposal for the community to vote on. All proposals are recorded on-chain with privacy protection.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium text-slate-700">
                Proposal Title *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter a clear and concise title for your proposal"
                className="w-full"
                maxLength={100}
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>Minimum 10 characters</span>
                <span>{formData.title.length}/100</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm font-medium text-slate-700">
                Category *
              </Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <Badge
                    key={category}
                    variant={formData.category === category ? "default" : "outline"}
                    className={`cursor-pointer transition-colors ${
                      formData.category === category
                        ? 'bg-slate-900 text-white'
                        : 'hover:bg-slate-100'
                    }`}
                    onClick={() => handleInputChange('category', category)}
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                Description *
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Provide a detailed description of your proposal, including rationale, implementation details, and expected outcomes..."
                className="min-h-[120px] resize-none"
                maxLength={2000}
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>Minimum 50 characters</span>
                <span>{formData.description.length}/2000</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-sm font-medium text-slate-700">
                Voting Duration
              </Label>
              <div className="flex items-center gap-3">
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  max="30"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', parseInt(e.target.value) || 7)}
                  className="w-20"
                />
                <span className="text-sm text-slate-600">days</span>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Calendar className="h-3 w-3" />
                  <span>
                    Voting will end on {new Date(Date.now() + formData.duration * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <Separator />

            <div className="bg-slate-50 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <FileText className="h-4 w-4" />
                Privacy Notice
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your proposal will be publicly visible, but your voting activity will remain private through 
                zero-knowledge proofs. Only the final vote counts will be revealed.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="text-xs text-slate-500">
                * Required fields
              </div>
              <Button
                type="submit"
                disabled={!isConnected || isSubmitting}
                className="bg-slate-900 hover:bg-slate-800 text-white px-6"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Proposal
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
