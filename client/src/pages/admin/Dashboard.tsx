import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { mockAdminAPI } from '../../services/mockAdminData';
import { 
  Users, 
  Building2, 
  Briefcase, 
  FileText, 
  TrendingUp, 
  MapPin,
  Target,
  Award,
  Loader2,
  RefreshCw
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { data: dashboardData, isLoading, error, refetch } = useQuery({
    queryKey: ['adminDashboard'],
    queryFn: mockAdminAPI.getDashboardStats,
    retry: 1
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="text-center py-12">
        <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Unable to Load Dashboard</h3>
        <p className="text-gray-600 mb-4">There was an error loading the dashboard data.</p>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Try Again
        </button>
      </div>
    );
  }

  const stats = dashboardData.data;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of the PM Internship System</p>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.overview.total_users.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Students: {stats.overview.total_students.toLocaleString()} | 
              Industries: {stats.overview.total_industries.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Internships</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.overview.active_internships.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total: {stats.overview.total_internships.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Applications</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.overview.total_applications.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Selected: {stats.overview.successful_allocations.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.overview.success_rate}%</div>
            <p className="text-xs text-muted-foreground">
              Allocation efficiency
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gender Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Gender Distribution
            </CardTitle>
            <CardDescription>
              Student gender breakdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(stats.demographics.gender_distribution).map(([gender, count]) => (
                <div key={gender} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      gender === 'male' ? 'bg-blue-500' : 
                      gender === 'female' ? 'bg-pink-500' : 
                      'bg-purple-500'
                    }`}></div>
                    <span className="capitalize">{gender}</span>
                  </div>
                  <span className="font-medium">{(count as number).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Social Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Social Category Distribution
            </CardTitle>
            <CardDescription>
              Student social category breakdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(stats.demographics.social_category_distribution).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${
                      category === 'general' ? 'bg-gray-500' :
                      category === 'obc' ? 'bg-blue-500' :
                      category === 'sc' ? 'bg-green-500' :
                      category === 'st' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}></div>
                    <span className="uppercase">{category}</span>
                  </div>
                  <span className="font-medium">{(count as number).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rural vs Urban */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Rural vs Urban Distribution
            </CardTitle>
            <CardDescription>
              Geographic distribution of students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3 bg-green-500"></div>
                  <span>Rural</span>
                </div>
                <div className="text-right">
                  <span className="font-medium">{stats.demographics.rural_urban_distribution.rural.toLocaleString()}</span>
                  <p className="text-xs text-muted-foreground">
                    {stats.demographics.rural_urban_distribution.rural_percentage}%
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3 bg-blue-500"></div>
                  <span>Urban</span>
                </div>
                <div className="text-right">
                  <span className="font-medium">{stats.demographics.rural_urban_distribution.urban.toLocaleString()}</span>
                  <p className="text-xs text-muted-foreground">
                    {(100 - parseFloat(stats.demographics.rural_urban_distribution.rural_percentage)).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sector Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building2 className="h-5 w-5 mr-2" />
              Industry Sectors
            </CardTitle>
            <CardDescription>
              Distribution of industry partners by sector
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {Object.entries(stats.demographics.sector_distribution)
                .sort(([,a], [,b]) => (b as number) - (a as number))
                .slice(0, 10)
                .map(([sector, count]) => (
                <div key={sector} className="flex items-center justify-between">
                  <span className="text-sm">{sector}</span>
                  <span className="font-medium text-sm">{(count as number).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Applications Trend */}
      {stats.trends.monthly_applications && stats.trends.monthly_applications.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Monthly Application Trends
            </CardTitle>
            <CardDescription>
              Application volume over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.trends.monthly_applications.map((month: any, index: number) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">
                    {new Date(month.month).toLocaleDateString('en-US', { 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full" 
                        style={{ 
                          width: `${Math.min(100, (month.count / Math.max(...stats.trends.monthly_applications.map((m: any) => m.count))) * 100)}%` 
                        }}
                      ></div>
                    </div>
                    <span className="font-medium text-sm w-12 text-right">{month.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
