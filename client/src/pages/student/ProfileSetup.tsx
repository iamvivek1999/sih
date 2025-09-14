import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { studentAPI } from '../../services/api';
import { useToast } from '../../components/ui/use-toast';
import { Loader2, User, MapPin, GraduationCap, Target, Award } from 'lucide-react';

interface ProfileFormData {
  phone: string;
  date_of_birth: string;
  gender: 'male' | 'female' | 'other';
  education: {
    degree: string;
    field: string;
    institution: string;
    graduation_year: string;
    cgpa: number;
  };
  skills: string[];
  location_pref: {
    state: string;
    city: string;
    remote_ok: boolean;
    relocate_ok: boolean;
  };
  sector_interests: string[];
  social_category: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  rural_flag: boolean;
  expected_stipend: number;
  bio: string;
}

const ProfileSetup: React.FC = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [skills, setSkills] = React.useState<string[]>([]);
  const [sectorInterests, setSectorInterests] = React.useState<string[]>([]);
  const [newSkill, setNewSkill] = React.useState('');
  const [newSector, setNewSector] = React.useState('');
  
  const { toast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<ProfileFormData>();

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      const updatedSkills = [...skills, newSkill.trim()];
      setSkills(updatedSkills);
      setValue('skills', updatedSkills);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    const updatedSkills = skills.filter(s => s !== skill);
    setSkills(updatedSkills);
    setValue('skills', updatedSkills);
  };

  const addSectorInterest = () => {
    if (newSector.trim() && !sectorInterests.includes(newSector.trim())) {
      const updatedSectors = [...sectorInterests, newSector.trim()];
      setSectorInterests(updatedSectors);
      setValue('sector_interests', updatedSectors);
      setNewSector('');
    }
  };

  const removeSectorInterest = (sector: string) => {
    const updatedSectors = sectorInterests.filter(s => s !== sector);
    setSectorInterests(updatedSectors);
    setValue('sector_interests', updatedSectors);
  };

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      await studentAPI.createProfile({
        ...data,
        skills,
        sector_interests: sectorInterests
      });
      
      toast({
        title: "Profile created successfully!",
        description: "Your student profile has been set up.",
      });
      
      navigate('/student/profile');
    } catch (error: any) {
      toast({
        title: "Failed to create profile",
        description: error.response?.data?.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Complete Your Profile</h1>
        <p className="text-gray-600 mt-2">Set up your student profile to get personalized internship recommendations</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              Personal Information
            </CardTitle>
            <CardDescription>
              Tell us about yourself
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91-9876543210"
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^\+91-[6-9]\d{9}$/,
                      message: 'Please enter a valid Indian mobile number'
                    }
                  })}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="date_of_birth">Date of Birth</Label>
                <Input
                  id="date_of_birth"
                  type="date"
                  {...register('date_of_birth', {
                    required: 'Date of birth is required'
                  })}
                />
                {errors.date_of_birth && (
                  <p className="text-sm text-red-600">{errors.date_of_birth.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="gender">Gender</Label>
                <select
                  id="gender"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  {...register('gender', { required: 'Gender is required' })}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && (
                  <p className="text-sm text-red-600">{errors.gender.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="social_category">Social Category</Label>
                <select
                  id="social_category"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  {...register('social_category', { required: 'Social category is required' })}
                >
                  <option value="">Select category</option>
                  <option value="general">General</option>
                  <option value="obc">OBC</option>
                  <option value="sc">SC</option>
                  <option value="st">ST</option>
                  <option value="ews">EWS</option>
                </select>
                {errors.social_category && (
                  <p className="text-sm text-red-600">{errors.social_category.message}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('rural_flag')}
                  className="mr-2"
                />
                <span className="text-sm">I am from a rural area</span>
              </label>
            </div>

            <div>
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                rows={3}
                placeholder="Tell us about yourself, your interests, and career goals..."
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                {...register('bio')}
              />
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="h-5 w-5 mr-2" />
              Education
            </CardTitle>
            <CardDescription>
              Your academic background
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="degree">Degree</Label>
                <select
                  id="degree"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  {...register('education.degree', { required: 'Degree is required' })}
                >
                  <option value="">Select degree</option>
                  <option value="diploma">Diploma</option>
                  <option value="bachelor">Bachelor's</option>
                  <option value="master">Master's</option>
                  <option value="phd">PhD</option>
                </select>
                {errors.education?.degree && (
                  <p className="text-sm text-red-600">{errors.education.degree.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="field">Field of Study</Label>
                <Input
                  id="field"
                  placeholder="e.g., Computer Science"
                  {...register('education.field', { required: 'Field of study is required' })}
                />
                {errors.education?.field && (
                  <p className="text-sm text-red-600">{errors.education.field.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="institution">Institution</Label>
                <Input
                  id="institution"
                  placeholder="e.g., IIT Delhi"
                  {...register('education.institution', { required: 'Institution is required' })}
                />
                {errors.education?.institution && (
                  <p className="text-sm text-red-600">{errors.education.institution.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="graduation_year">Graduation Year</Label>
                <Input
                  id="graduation_year"
                  type="number"
                  placeholder="2024"
                  {...register('education.graduation_year', { 
                    required: 'Graduation year is required',
                    min: { value: 1950, message: 'Invalid year' },
                    max: { value: new Date().getFullYear() + 5, message: 'Invalid year' }
                  })}
                />
                {errors.education?.graduation_year && (
                  <p className="text-sm text-red-600">{errors.education.graduation_year.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="cgpa">CGPA/Percentage</Label>
                <Input
                  id="cgpa"
                  type="number"
                  step="0.1"
                  placeholder="8.5"
                  {...register('education.cgpa', { 
                    required: 'CGPA is required',
                    min: { value: 0, message: 'Invalid CGPA' },
                    max: { value: 10, message: 'Invalid CGPA' }
                  })}
                />
                {errors.education?.cgpa && (
                  <p className="text-sm text-red-600">{errors.education.cgpa.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="expected_stipend">Expected Stipend (₹)</Label>
                <Input
                  id="expected_stipend"
                  type="number"
                  placeholder="25000"
                  {...register('expected_stipend', { 
                    required: 'Expected stipend is required',
                    min: { value: 0, message: 'Invalid amount' }
                  })}
                />
                {errors.expected_stipend && (
                  <p className="text-sm text-red-600">{errors.expected_stipend.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Skills
            </CardTitle>
            <CardDescription>
              Add your technical and soft skills
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="e.g., JavaScript, Python, Communication"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <Button type="button" onClick={addSkill}>
                Add
              </Button>
            </div>
            
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-2 text-indigo-600 hover:text-indigo-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sector Interests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Sector Interests
            </CardTitle>
            <CardDescription>
              Industries you're interested in
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Technology, Healthcare, Finance"
                value={newSector}
                onChange={(e) => setNewSector(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSectorInterest())}
              />
              <Button type="button" onClick={addSectorInterest}>
                Add
              </Button>
            </div>
            
            {sectorInterests.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {sectorInterests.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                  >
                    {sector}
                    <button
                      type="button"
                      onClick={() => removeSectorInterest(sector)}
                      className="ml-2 text-green-600 hover:text-green-800"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Location Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Location Preferences
            </CardTitle>
            <CardDescription>
              Where would you like to work?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  placeholder="e.g., Delhi"
                  {...register('location_pref.state', { required: 'State is required' })}
                />
                {errors.location_pref?.state && (
                  <p className="text-sm text-red-600">{errors.location_pref.state.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="e.g., New Delhi"
                  {...register('location_pref.city', { required: 'City is required' })}
                />
                {errors.location_pref?.city && (
                  <p className="text-sm text-red-600">{errors.location_pref.city.message}</p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('location_pref.remote_ok')}
                  className="mr-2"
                />
                <span className="text-sm">Open to remote work</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register('location_pref.relocate_ok')}
                  className="mr-2"
                />
                <span className="text-sm">Willing to relocate</span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            size="lg"
            disabled={isLoading}
            className="w-full md:w-auto"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Profile...
              </>
            ) : (
              'Complete Profile'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSetup;
