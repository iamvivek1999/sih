import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { mockStudentAPI } from '../../services/mockStudentData';
import { useToast } from '../../components/ui/use-toast';
import { 
  FileText, 
  Building2, 
  MapPin, 
  Clock, 
  DollarSign, 
  Calendar,
  CheckCircle,
  XCircle,
  Clock as ClockIcon,
  AlertCircle,
  Loader2,
  Eye
} from 'lucide-react';
import { formatDate, getStatusColor, getStatusLabel } from '../../lib/utils';

const Applications: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>('');
  const { toast } = useToast();

  const { data: applicationsData, isLoading, error } = useQuery({
    queryKey: ['studentApplications', statusFilter],
    queryFn: () => mockStudentAPI.getApplications({ status: statusFilter || undefined }),
    retry: 1
  });

  const handleWithdraw = async (applicationId: string, title: string) => {
    try {
      await mockStudentAPI.withdrawApplication(applicationId);
      toast({
        title: "Application withdrawn",
        description: `Successfully withdrew application for ${title}`,
      });
    } catch (error: any) {
      toast({
        title: "Withdrawal failed",
        description: error.response?.data?.message || "Could not withdraw application",
        variant: "destructive",
      });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied':
        return <ClockIcon className="h-4 w-4" />;
      case 'shortlisted':
        return <AlertCircle className="h-4 w-4" />;
      case 'selected':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load Applications</h3>
        <p className="text-gray-600">There was an error loading your applications.</p>
      </div>
    );
  }

  const applications = applicationsData?.data?.applications || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
          <p className="text-gray-600 mt-1">Track your internship applications</p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm"
          >
            <option value="">All Status</option>
            <option value="applied">Applied</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="selected">Selected</option>
            <option value="rejected">Rejected</option>
            <option value="withdrawn">Withdrawn</option>
          </select>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Found</h3>
          <p className="text-gray-600 mb-4">
            {statusFilter 
              ? `No applications found with status "${statusFilter}"`
              : "You haven't applied to any internships yet."
            }
          </p>
          {!statusFilter && (
            <Button onClick={() => window.location.href = '/student/recommendations'}>
              Browse Recommendations
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application: any) => (
            <Card key={application.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{application.Internship?.title}</CardTitle>
                    <CardDescription className="flex items-center text-base">
                      <Building2 className="h-4 w-4 mr-2" />
                      {application.Internship?.Industry?.company_name}
                    </CardDescription>
                  </div>
                  <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                    {getStatusIcon(application.status)}
                    <span className="ml-2">{getStatusLabel(application.status)}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Application Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>
                      {application.Internship?.location?.city}, {application.Internship?.location?.state}
                    </span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{application.Internship?.duration_months} months</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span>₹{application.Internship?.stipend?.toLocaleString()}/month</span>
                  </div>
                </div>

                {/* Application Timeline */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h5 className="font-medium text-gray-900 mb-2">Application Timeline</h5>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        Applied on
                      </span>
                      <span>{formatDate(application.applied_date)}</span>
                    </div>
                    
                    {application.interview_date && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          Interview scheduled
                        </span>
                        <span>{formatDate(application.interview_date)}</span>
                      </div>
                    )}

                    {application.ai_match_score && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          AI Match Score
                        </span>
                        <span className="font-medium">{application.ai_match_score.toFixed(1)}%</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Cover Letter Preview */}
                {application.cover_letter && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h5 className="font-medium text-blue-900 mb-2">Cover Letter</h5>
                    <p className="text-blue-800 text-sm line-clamp-3">
                      {application.cover_letter}
                    </p>
                  </div>
                )}

                {/* Notes */}
                {application.notes && (
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <h5 className="font-medium text-yellow-900 mb-2">Notes from Industry</h5>
                    <p className="text-yellow-800 text-sm">{application.notes}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    Application ID: {application.id.slice(-8)}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    
                    {['applied', 'shortlisted'].includes(application.status) && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleWithdraw(application.id, application.Internship?.title)}
                      >
                        Withdraw
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {applicationsData?.data?.pagination && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {applications.length} of {applicationsData.data.pagination.total_count} applications
          </div>
          <div className="flex items-center space-x-2">
            {/* Add pagination controls here if needed */}
          </div>
        </div>
      )}
    </div>
  );
};

export default Applications;
