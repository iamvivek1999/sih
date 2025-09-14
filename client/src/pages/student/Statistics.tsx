import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { mockStudentAPI } from '../../services/mockStudentData';
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Target,
  TrendingUp,
  Loader2
} from 'lucide-react';

const Statistics: React.FC = () => {
  const { data: statsData, isLoading, error } = useQuery({
    queryKey: ['studentStatistics'],
    queryFn: mockStudentAPI.getStatistics,
    retry: 1
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-gray-600">Loading statistics...</p>
        </div>
      </div>
    );
  }

  if (error || !statsData) {
    return (
      <div className="text-center py-12">
        <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load Statistics</h3>
        <p className="text-gray-600">There was an error loading your statistics.</p>
      </div>
    );
  }

  const stats = statsData.data;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied':
        return <Clock className="h-4 w-4" />;
      case 'selected':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'text-blue-600 bg-blue-100';
      case 'selected':
        return 'text-green-600 bg-green-100';
      case 'rejected':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Statistics</h1>
        <p className="text-gray-600 mt-1">Track your internship application performance</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_applications}</div>
            <p className="text-xs text-muted-foreground">
              All time applications
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.success_rate}%</div>
            <p className="text-xs text-muted-foreground">
              Selection rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selected</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.status_breakdown?.selected || 0}</div>
            <p className="text-xs text-muted-foreground">
              Successful applications
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Application Status Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Application Status Breakdown</CardTitle>
          <CardDescription>
            Distribution of your applications by status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(stats.status_breakdown || {}).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`p-2 rounded-full mr-3 ${getStatusColor(status)}`}>
                    {getStatusIcon(status)}
                  </div>
                  <span className="capitalize font-medium">{status}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ 
                        width: `${Math.min(100, (count as number / stats.total_applications) * 100)}%` 
                      }}
                    ></div>
                  </div>
                  <span className="font-medium w-12 text-right">{count as React.ReactNode}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
          <CardDescription>
            Key metrics and recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Success Rate Analysis */}
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">Success Rate Analysis</h4>
              <p className="text-green-800 text-sm">
                {parseFloat(stats.success_rate) > 20 
                  ? "Excellent! Your success rate is above average. Keep up the great work!"
                  : parseFloat(stats.success_rate) > 10
                  ? "Good progress! Consider refining your application strategy to improve your success rate."
                  : "Consider reviewing your application approach. Focus on matching your skills with internship requirements."
                }
              </p>
            </div>

            {/* Application Volume */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Application Strategy</h4>
              <p className="text-blue-800 text-sm">
                {stats.total_applications > 10
                  ? "You've been proactive with applications! Quality over quantity is key for better success rates."
                  : stats.total_applications > 5
                  ? "Good application volume. Consider applying to more opportunities that match your skills."
                  : "Consider applying to more internships. The more applications you submit, the higher your chances of success."
                }
              </p>
            </div>

            {/* Recommendations */}
            <div className="bg-purple-50 rounded-lg p-4">
              <h4 className="font-medium text-purple-900 mb-2">Recommendations</h4>
              <ul className="text-purple-800 text-sm space-y-1">
                <li>• Keep your profile updated with latest skills and achievements</li>
                <li>• Write personalized cover letters for each application</li>
                <li>• Apply to internships that closely match your skills and interests</li>
                <li>• Follow up on applications after the expected review period</li>
                <li>• Build your portfolio with relevant projects and experiences</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Next steps to improve your internship prospects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => window.location.href = '/student/recommendations'}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <Target className="h-6 w-6 text-indigo-600 mb-2" />
              <h4 className="font-medium text-gray-900">Browse Recommendations</h4>
              <p className="text-gray-600 text-sm mt-1">Find internships that match your profile</p>
            </button>

            <button
              onClick={() => window.location.href = '/student/profile'}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <CheckCircle className="h-6 w-6 text-green-600 mb-2" />
              <h4 className="font-medium text-gray-900">Update Profile</h4>
              <p className="text-gray-600 text-sm mt-1">Keep your skills and preferences current</p>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Statistics;
