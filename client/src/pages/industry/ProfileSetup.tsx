import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { industryAPI } from '../../services/api';
import { useToast } from '../../components/ui/use-toast';
import { Loader2, Building2, MapPin, Globe, Users, Calendar } from 'lucide-react';

interface ProfileFormData {
  company_name: string;
  sector: string;
  location: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  website: string;
  description: string;
  company_size: 'startup' | 'small' | 'medium' | 'large' | 'enterprise';
  established_year: number;
  contact_person: string;
  contact_phone: string;
  contact_email: string;
}

const ProfileSetup: React.FC = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>();

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      await industryAPI.createProfile(data);
      
      toast({
        title: "Profile created successfully!",
        description: "Your industry profile has been set up.",
      });
      
      navigate('/industry/profile');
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
        <h1 className="text-3xl font-bold text-gray-900">Complete Your Company Profile</h1>
        <p className="text-gray-600 mt-2">Set up your industry profile to start posting internships</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Company Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="h-5 w-5 mr-2" />
              Company Information
            </CardTitle>
            <CardDescription>
              Tell us about your organization
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="company_name">Company Name</Label>
                <Input
                  id="company_name"
                  placeholder="e.g., TechCorp Solutions"
                  {...register('company_name', {
                    required: 'Company name is required',
                    minLength: {
                      value: 2,
                      message: 'Company name must be at least 2 characters'
                    }
                  })}
                />
                {errors.company_name && (
                  <p className="text-sm text-red-600">{errors.company_name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="sector">Industry Sector</Label>
                <select
                  id="sector"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  {...register('sector', { required: 'Sector is required' })}
                >
                  <option value="">Select sector</option>
                  <option value="Technology">Technology</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                  <option value="Education">Education</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Retail">Retail</option>
                  <option value="Automotive">Automotive</option>
                  <option value="Real Estate">Real Estate</option>
                  <option value="Media & Entertainment">Media & Entertainment</option>
                  <option value="Telecommunications">Telecommunications</option>
                  <option value="Energy">Energy</option>
                  <option value="Agriculture">Agriculture</option>
                  <option value="Tourism">Tourism</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Government">Government</option>
                  <option value="Non-profit">Non-profit</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Blockchain">Blockchain</option>
                  <option value="Fintech">Fintech</option>
                  <option value="Edtech">Edtech</option>
                  <option value="Healthtech">Healthtech</option>
                  <option value="Agritech">Agritech</option>
                  <option value="Cleantech">Cleantech</option>
                </select>
                {errors.sector && (
                  <p className="text-sm text-red-600">{errors.sector.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="company_size">Company Size</Label>
                <select
                  id="company_size"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  {...register('company_size', { required: 'Company size is required' })}
                >
                  <option value="">Select size</option>
                  <option value="startup">Startup (1-10 employees)</option>
                  <option value="small">Small (11-50 employees)</option>
                  <option value="medium">Medium (51-200 employees)</option>
                  <option value="large">Large (201-1000 employees)</option>
                  <option value="enterprise">Enterprise (1000+ employees)</option>
                </select>
                {errors.company_size && (
                  <p className="text-sm text-red-600">{errors.company_size.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="established_year">Established Year</Label>
                <Input
                  id="established_year"
                  type="number"
                  placeholder="2010"
                  {...register('established_year', {
                    required: 'Established year is required',
                    min: {
                      value: 1800,
                      message: 'Invalid year'
                    },
                    max: {
                      value: new Date().getFullYear(),
                      message: 'Year cannot be in the future'
                    }
                  })}
                />
                {errors.established_year && (
                  <p className="text-sm text-red-600">{errors.established_year.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://www.company.com"
                  {...register('website', {
                    pattern: {
                      value: /^https?:\/\/.+\..+/,
                      message: 'Please enter a valid website URL'
                    }
                  })}
                />
                {errors.website && (
                  <p className="text-sm text-red-600">{errors.website.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="description">Company Description</Label>
                <textarea
                  id="description"
                  rows={4}
                  placeholder="Describe your company, its mission, and what makes it unique..."
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  {...register('description')}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Location
            </CardTitle>
            <CardDescription>
              Your company's primary location
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  placeholder="123 Business Park, Sector 5"
                  {...register('location.address', { required: 'Address is required' })}
                />
                {errors.location?.address && (
                  <p className="text-sm text-red-600">{errors.location.address.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="Bangalore"
                  {...register('location.city', { required: 'City is required' })}
                />
                {errors.location?.city && (
                  <p className="text-sm text-red-600">{errors.location.city.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  placeholder="Karnataka"
                  {...register('location.state', { required: 'State is required' })}
                />
                {errors.location?.state && (
                  <p className="text-sm text-red-600">{errors.location.state.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="pincode">Pincode</Label>
                <Input
                  id="pincode"
                  placeholder="560001"
                  {...register('location.pincode', {
                    required: 'Pincode is required',
                    pattern: {
                      value: /^[1-9][0-9]{5}$/,
                      message: 'Please enter a valid 6-digit pincode'
                    }
                  })}
                />
                {errors.location?.pincode && (
                  <p className="text-sm text-red-600">{errors.location.pincode.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  defaultValue="India"
                  {...register('location.country', { required: 'Country is required' })}
                />
                {errors.location?.country && (
                  <p className="text-sm text-red-600">{errors.location.country.message}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Contact Information
            </CardTitle>
            <CardDescription>
              Primary contact for internship-related queries
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contact_person">Contact Person</Label>
                <Input
                  id="contact_person"
                  placeholder="John Smith"
                  {...register('contact_person')}
                />
              </div>

              <div>
                <Label htmlFor="contact_phone">Contact Phone</Label>
                <Input
                  id="contact_phone"
                  type="tel"
                  placeholder="+91-9876543210"
                  {...register('contact_phone', {
                    pattern: {
                      value: /^\+91-[6-9]\d{9}$/,
                      message: 'Please enter a valid Indian mobile number'
                    }
                  })}
                />
                {errors.contact_phone && (
                  <p className="text-sm text-red-600">{errors.contact_phone.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="contact_email">Contact Email</Label>
                <Input
                  id="contact_email"
                  type="email"
                  placeholder="hr@company.com"
                  {...register('contact_email', {
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Please enter a valid email address'
                    }
                  })}
                />
                {errors.contact_email && (
                  <p className="text-sm text-red-600">{errors.contact_email.message}</p>
                )}
              </div>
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
