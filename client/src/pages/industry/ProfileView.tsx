import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { mockIndustryAPI } from '../../services/mockIndustryData';
import { 
  Building2, 
  MapPin, 
  Globe, 
  Users, 
  Calendar,
  Edit,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

const ProfileView: React.FC = () => {
  const navigate = useNavigate();

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ['industryProfile'],
    queryFn: mockIndustryAPI.getProfile,
    retry: 1
  });

  const industry = profile?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error || !industry) {
    return (
      <div className="text-center py-12">
        <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Profile Found</h3>
        <p className="text-gray-600 mb-4">You need to create your industry profile first.</p>
        <Button onClick={() => navigate('/industry/profile/setup')}>
          Create Profile
        </Button>
      </div>
    );
  }

  const getCompanySizeLabel = (size: string) => {
    const labels: { [key: string]: string } = {
      startup: 'Startup (1-10 employees)',
      small: 'Small (11-50 employees)',
      medium: 'Medium (51-200 employees)',
      large: 'Large (201-1000 employees)',
      enterprise: 'Enterprise (1000+ employees)'
    };
    return labels[size] || size;
  };

  const getVerificationStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getVerificationStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'rejected':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Company Profile</h1>
          <p className="text-gray-600 mt-1">Manage your company information and settings</p>
        </div>
        <Button
          onClick={() => navigate('/industry/profile/setup')}
          variant="outline"
          className="flex items-center"
        >
          <Edit className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Summary */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="h-5 w-5 mr-2" />
                Company Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-10 w-10 text-indigo-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">{industry.company_name}</h3>
                <p className="text-gray-600 capitalize">{industry.sector}</p>
              </div>

              {/* Verification Status */}
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getVerificationStatusColor(industry.verification_status)}`}>
                {getVerificationStatusIcon(industry.verification_status)}
                <span className="ml-2 capitalize">{industry.verification_status}</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <Users className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">{getCompanySizeLabel(industry.company_size)}</span>
                </div>

                <div className="flex items-center text-sm">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Est. {industry.established_year}</span>
                </div>

                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">{industry.location?.city}, {industry.location?.state}</span>
                </div>

                {industry.website && (
                  <div className="flex items-center text-sm">
                    <Globe className="h-4 w-4 mr-2 text-gray-400" />
                    <a 
                      href={industry.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      Visit Website
                    </a>
                  </div>
                )}
              </div>

              {/* Contact Information */}
              {(industry.contact_person || industry.contact_phone || industry.contact_email) && (
                <div className="pt-4 border-t">
                  <h4 className="font-medium text-gray-900 mb-2">Contact Information</h4>
                  <div className="space-y-1">
                    {industry.contact_person && (
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{industry.contact_person}</span>
                      </div>
                    )}
                    {industry.contact_phone && (
                      <div className="flex items-center text-sm">
                        <Phone className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{industry.contact_phone}</span>
                      </div>
                    )}
                    {industry.contact_email && (
                      <div className="flex items-center text-sm">
                        <Mail className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">{industry.contact_email}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Detailed Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Company Description */}
          {industry.description && (
            <Card>
              <CardHeader>
                <CardTitle>About {industry.company_name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{industry.description}</p>
              </CardContent>
            </Card>
          )}

          {/* Location Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <label className="text-sm font-medium text-gray-500">Address</label>
                  <p className="text-gray-900">{industry.location?.address}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">City</label>
                    <p className="text-gray-900">{industry.location?.city}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">State</label>
                    <p className="text-gray-900">{industry.location?.state}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Pincode</label>
                    <p className="text-gray-900">{industry.location?.pincode}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Country</label>
                  <p className="text-gray-900">{industry.location?.country}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Company Details */}
          <Card>
            <CardHeader>
              <CardTitle>Company Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Industry Sector</label>
                  <p className="text-gray-900">{industry.sector}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Company Size</label>
                  <p className="text-gray-900">{getCompanySizeLabel(industry.company_size)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Established Year</label>
                  <p className="text-gray-900">{industry.established_year}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Verification Status</label>
                  <div className="flex items-center">
                    {getVerificationStatusIcon(industry.verification_status)}
                    <span className="ml-2 capitalize text-gray-900">{industry.verification_status}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Verification Documents */}
          {industry.verification_documents && industry.verification_documents.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Verification Documents</CardTitle>
                <CardDescription>
                  Documents submitted for verification
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {industry.verification_documents.map((doc: string, index: number) => (
                    <div key={index} className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      <span className="text-gray-700">{doc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
