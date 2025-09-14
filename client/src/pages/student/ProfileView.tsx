import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { mockStudentAPI } from '../../services/mockStudentData';
import { useToast } from '../../components/ui/use-toast';
import { 
  User, 
  MapPin, 
  GraduationCap, 
  Target, 
  Award, 
  Edit, 
  Phone, 
  Calendar,
  MapPin as LocationIcon,
  Globe,
  Briefcase,
  DollarSign
} from 'lucide-react';
import { formatDate } from '../../lib/utils';

const ProfileView: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ['studentProfile'],
    queryFn: mockStudentAPI.getProfile,
    retry: 1
  });

  const student = profile?.data;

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

  if (error || !student) {
    return (
      <div className="text-center py-12">
        <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Profile Found</h3>
        <p className="text-gray-600 mb-4">You need to create your student profile first.</p>
        <Button onClick={() => navigate('/student/profile/setup')}>
          Create Profile
        </Button>
      </div>
    );
  }

  const getSocialCategoryLabel = (category: string) => {
    const labels: { [key: string]: string } = {
      general: 'General',
      obc: 'OBC',
      sc: 'SC',
      st: 'ST',
      ews: 'EWS'
    };
    return labels[category] || category;
  };

  const getGenderLabel = (gender: string) => {
    const labels: { [key: string]: string } = {
      male: 'Male',
      female: 'Female',
      other: 'Other'
    };
    return labels[gender] || gender;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-1">Manage your student profile and preferences</p>
        </div>
        <Button
          onClick={() => setIsEditing(!isEditing)}
          variant="outline"
          className="flex items-center"
        >
          <Edit className="h-4 w-4 mr-2" />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Summary */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Profile Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-indigo-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">{student.name}</h3>
                <p className="text-gray-600">{student.email}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-sm">
                  <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Age: </span>
                  <span className="ml-1">
                    {student.date_of_birth 
                      ? Math.floor((new Date().getTime() - new Date(student.date_of_birth).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
                      : 'Not specified'
                    } years
                  </span>
                </div>

                <div className="flex items-center text-sm">
                  <User className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Gender: </span>
                  <span className="ml-1">{getGenderLabel(student.gender)}</span>
                </div>

                <div className="flex items-center text-sm">
                  <Award className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">Category: </span>
                  <span className="ml-1">{getSocialCategoryLabel(student.social_category)}</span>
                </div>

                {student.rural_flag && (
                  <div className="flex items-center text-sm">
                    <LocationIcon className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="text-blue-600 font-medium">Rural Area</span>
                  </div>
                )}
              </div>

              {student.phone && (
                <div className="flex items-center text-sm">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  <span className="text-gray-600">{student.phone}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Detailed Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="h-5 w-5 mr-2" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Degree</label>
                  <p className="text-gray-900 capitalize">{student.education?.degree || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Field of Study</label>
                  <p className="text-gray-900">{student.education?.field || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Institution</label>
                  <p className="text-gray-900">{student.education?.institution || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Graduation Year</label>
                  <p className="text-gray-900">{student.education?.graduation_year || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">CGPA/Percentage</label>
                  <p className="text-gray-900">{student.education?.cgpa || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Expected Stipend</label>
                  <p className="text-gray-900">
                    {student.expected_stipend 
                      ? `₹${student.expected_stipend.toLocaleString()}` 
                      : 'Not specified'
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          {student.skills && student.skills.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {student.skills.map((skill: string, index: number) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-indigo-100 text-indigo-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sector Interests */}
          {student.sector_interests && student.sector_interests.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  Sector Interests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {student.sector_interests.map((sector: string, index: number) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Location Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Location Preferences
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Preferred State</label>
                  <p className="text-gray-900">{student.location_pref?.state || 'Not specified'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Preferred City</label>
                  <p className="text-gray-900">{student.location_pref?.city || 'Not specified'}</p>
                </div>
              </div>
              
              <div className="mt-4 flex items-center space-x-6">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2 ${student.location_pref?.remote_ok ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-600">Open to remote work</span>
                </div>
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2 ${student.location_pref?.relocate_ok ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  <span className="text-sm text-gray-600">Willing to relocate</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bio */}
          {student.bio && (
            <Card>
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{student.bio}</p>
              </CardContent>
            </Card>
          )}

          {/* Availability */}
          {(student.availability_start || student.availability_end) && (
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Available From</label>
                    <p className="text-gray-900">
                      {student.availability_start ? formatDate(student.availability_start) : 'Not specified'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Available Until</label>
                    <p className="text-gray-900">
                      {student.availability_end ? formatDate(student.availability_end) : 'Not specified'}
                    </p>
                  </div>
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
