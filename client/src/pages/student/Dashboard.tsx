import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  User, 
  Briefcase, 
  FileText, 
  BarChart3,
  TrendingUp,
  Calendar,
  Award
} from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Active Applications',
      value: '3',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Recommendations',
      value: '12',
      icon: Briefcase,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Profile Completion',
      value: '85%',
      icon: User,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Match Score',
      value: '92%',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      title: 'Applied for Software Developer Internship',
      company: 'TechCorp Solutions',
      date: '2 hours ago',
      status: 'Applied'
    },
    {
      id: 2,
      title: 'New recommendation available',
      company: 'DataFlow Analytics',
      date: '1 day ago',
      status: 'Recommended'
    },
    {
      id: 3,
      title: 'Profile updated successfully',
      company: 'System',
      date: '2 days ago',
      status: 'Updated'
    }
  ];

  const quickActions = [
    {
      title: 'View Profile',
      description: 'Update your profile information',
      href: '/student/profile',
      icon: User,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Browse Recommendations',
      description: 'Find internships matching your profile',
      href: '/student/recommendations',
      icon: Briefcase,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Track Applications',
      description: 'Monitor your application status',
      href: '/student/applications',
      icon: FileText,
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'View Statistics',
      description: 'Analyze your performance',
      href: '/student/statistics',
      icon: BarChart3,
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your internship applications.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-500">{activity.company}</p>
                  <p className="text-xs text-gray-400">{activity.date}</p>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.href}>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${action.color} text-white`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{action.title}</p>
                        <p className="text-xs text-gray-500">{action.description}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Upcoming Deadlines */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Software Developer Internship</p>
              <p className="text-xs text-gray-500">TechCorp Solutions</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-yellow-800">2 days left</p>
              <p className="text-xs text-gray-500">Dec 15, 2024</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-gray-900">Data Science Internship</p>
              <p className="text-xs text-gray-500">DataFlow Analytics</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-red-800">1 day left</p>
              <p className="text-xs text-gray-500">Dec 14, 2024</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StudentDashboard;
