import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { useToast } from '../../components/ui/use-toast';
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  X,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Briefcase
} from 'lucide-react';

interface InternshipFormData {
  title: string;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
  durationMonths: number;
  stipend: number;
  capacity: number;
  locationType: 'office' | 'remote' | 'hybrid';
  address: string;
  city: string;
  state: string;
  pincode: string;
  startDate: string;
  applicationDeadline: string;
  minEducation: 'diploma' | 'bachelor' | 'master' | 'phd';
  minCgpa: number;
  maxGraduationYear: number;
  specificRequirements: string[];
  benefits: string[];
  responsibilities: string[];
  learningOutcomes: string[];
  requiresPortfolio: boolean;
  requiresTest: boolean;
}

const CreateInternship: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newRequirement, setNewRequirement] = useState('');
  const [newBenefit, setNewBenefit] = useState('');
  const [newResponsibility, setNewResponsibility] = useState('');
  const [newLearningOutcome, setNewLearningOutcome] = useState('');

  const [formData, setFormData] = useState<InternshipFormData>({
    title: '',
    description: '',
    requiredSkills: [],
    preferredSkills: [],
    durationMonths: 3,
    stipend: 0,
    capacity: 1,
    locationType: 'office',
    address: '',
    city: '',
    state: '',
    pincode: '',
    startDate: '',
    applicationDeadline: '',
    minEducation: 'bachelor',
    minCgpa: 6.0,
    maxGraduationYear: new Date().getFullYear() + 1,
    specificRequirements: [],
    benefits: [],
    responsibilities: [],
    learningOutcomes: [],
    requiresPortfolio: false,
    requiresTest: false,
  });

  const handleInputChange = (field: keyof InternshipFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addToList = (field: 'requiredSkills' | 'preferredSkills' | 'specificRequirements' | 'benefits' | 'responsibilities' | 'learningOutcomes', value: string) => {
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        [field]: [...prev[field], value.trim()]
      }));
    }
  };

  const removeFromList = (field: 'requiredSkills' | 'preferredSkills' | 'specificRequirements' | 'benefits' | 'responsibilities' | 'learningOutcomes', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Success!",
        description: "Internship posted successfully!",
      });
      
      navigate('/industry/internships');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post internship. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/industry/internships')}
          className="flex items-center"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Internships
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Post New Internship</h1>
          <p className="text-gray-600 mt-1">Create a new internship opportunity for students</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Briefcase className="h-5 w-5 mr-2" />
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Label htmlFor="title">Internship Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g., Software Developer Intern"
                required
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="description">Description *</Label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe the internship role, company culture, and what students will learn..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                rows={4}
                required
              />
            </div>
            <div>
              <Label htmlFor="duration">Duration (months) *</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                max="12"
                value={formData.durationMonths}
                onChange={(e) => handleInputChange('durationMonths', parseInt(e.target.value))}
                required
              />
            </div>
            <div>
              <Label htmlFor="stipend">Stipend (₹) *</Label>
              <Input
                id="stipend"
                type="number"
                min="0"
                value={formData.stipend}
                onChange={(e) => handleInputChange('stipend', parseInt(e.target.value))}
                placeholder="0"
                required
              />
            </div>
            <div>
              <Label htmlFor="capacity">Number of Positions *</Label>
              <Input
                id="capacity"
                type="number"
                min="1"
                value={formData.capacity}
                onChange={(e) => handleInputChange('capacity', parseInt(e.target.value))}
                required
              />
            </div>
          </div>
        </Card>

        {/* Skills Required */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills & Requirements</h2>
          <div className="space-y-4">
            <div>
              <Label>Required Skills *</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.requiredSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeFromList('requiredSkills', index)}
                      className="ml-2 text-blue-600 hover:text-blue-800"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2 mt-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add required skill"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    addToList('requiredSkills', newSkill);
                    setNewSkill('');
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label>Preferred Skills</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.preferredSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeFromList('preferredSkills', index)}
                      className="ml-2 text-green-600 hover:text-green-800"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2 mt-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add preferred skill"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    addToList('preferredSkills', newSkill);
                    setNewSkill('');
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Location */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Location
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="locationType">Work Type *</Label>
              <select
                id="locationType"
                value={formData.locationType}
                onChange={(e) => handleInputChange('locationType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="office">Office</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="e.g., Mumbai"
                required
              />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
                placeholder="e.g., Maharashtra"
                required
              />
            </div>
            <div>
              <Label htmlFor="pincode">Pincode *</Label>
              <Input
                id="pincode"
                value={formData.pincode}
                onChange={(e) => handleInputChange('pincode', e.target.value)}
                placeholder="e.g., 400001"
                required
              />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="address">Full Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Complete address"
              />
            </div>
          </div>
        </Card>

        {/* Dates */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Important Dates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="startDate">Start Date *</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="applicationDeadline">Application Deadline *</Label>
              <Input
                id="applicationDeadline"
                type="date"
                value={formData.applicationDeadline}
                onChange={(e) => handleInputChange('applicationDeadline', e.target.value)}
                required
              />
            </div>
          </div>
        </Card>

        {/* Eligibility */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Eligibility Criteria</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <Label htmlFor="minEducation">Minimum Education *</Label>
              <select
                id="minEducation"
                value={formData.minEducation}
                onChange={(e) => handleInputChange('minEducation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              >
                <option value="diploma">Diploma</option>
                <option value="bachelor">Bachelor's</option>
                <option value="master">Master's</option>
                <option value="phd">PhD</option>
              </select>
            </div>
            <div>
              <Label htmlFor="minCgpa">Minimum CGPA *</Label>
              <Input
                id="minCgpa"
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formData.minCgpa}
                onChange={(e) => handleInputChange('minCgpa', parseFloat(e.target.value))}
                required
              />
            </div>
            <div>
              <Label htmlFor="maxGraduationYear">Max Graduation Year *</Label>
              <Input
                id="maxGraduationYear"
                type="number"
                min="2020"
                max="2030"
                value={formData.maxGraduationYear}
                onChange={(e) => handleInputChange('maxGraduationYear', parseInt(e.target.value))}
                required
              />
            </div>
          </div>
        </Card>

        {/* Additional Information */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h2>
          <div className="space-y-6">
            <div>
              <Label>Benefits</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.benefits.map((benefit, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800"
                  >
                    {benefit}
                    <button
                      type="button"
                      onClick={() => removeFromList('benefits', index)}
                      className="ml-2 text-purple-600 hover:text-purple-800"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2 mt-2">
                <Input
                  value={newBenefit}
                  onChange={(e) => setNewBenefit(e.target.value)}
                  placeholder="Add benefit"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    addToList('benefits', newBenefit);
                    setNewBenefit('');
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label>Responsibilities</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.responsibilities.map((responsibility, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800"
                  >
                    {responsibility}
                    <button
                      type="button"
                      onClick={() => removeFromList('responsibilities', index)}
                      className="ml-2 text-orange-600 hover:text-orange-800"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2 mt-2">
                <Input
                  value={newResponsibility}
                  onChange={(e) => setNewResponsibility(e.target.value)}
                  placeholder="Add responsibility"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    addToList('responsibilities', newResponsibility);
                    setNewResponsibility('');
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <Label>Learning Outcomes</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.learningOutcomes.map((outcome, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-teal-100 text-teal-800"
                  >
                    {outcome}
                    <button
                      type="button"
                      onClick={() => removeFromList('learningOutcomes', index)}
                      className="ml-2 text-teal-600 hover:text-teal-800"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2 mt-2">
                <Input
                  value={newLearningOutcome}
                  onChange={(e) => setNewLearningOutcome(e.target.value)}
                  placeholder="Add learning outcome"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    addToList('learningOutcomes', newLearningOutcome);
                    setNewLearningOutcome('');
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.requiresPortfolio}
                  onChange={(e) => handleInputChange('requiresPortfolio', e.target.checked)}
                  className="mr-2"
                />
                Requires Portfolio
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.requiresTest}
                  onChange={(e) => handleInputChange('requiresTest', e.target.checked)}
                  className="mr-2"
                />
                Requires Test
              </label>
            </div>
          </div>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/industry/internships')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Posting...' : 'Post Internship'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateInternship;
