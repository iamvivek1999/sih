import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  Building2, 
  Briefcase, 
  Users, 
  FileText, 
  BarChart3,
  TrendingUp,
  Calendar,
  Plus
} from 'lucide-react';

const IndustryDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Active Internships',
      value: '5',
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Applications',
      value: '127',
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Selected Candidates',
      value: '23',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Success Rate',
      value: '89%',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      title: 'New application received',
      internship: 'Software Developer Internship',
      candidate: 'John Doe',
      date: '1 hour ago',
      status: 'New'
    },
    {
      id: 2,
      title: 'Candidate selected',
      internship: 'Data Science Internship',
      candidate: 'Jane Smith',
      date: '3 hours ago',
      status: 'Selected'
    },
    {
      id: 3,
      title: 'Internship posted',
      internship: 'Marketing Internship',
      candidate: 'System',
      date: '1 day ago',
      status: 'Posted'
    }
  ];

  const quickActions = [
    {
      title: 'Post New Internship',
      description: 'Create a new internship opportunity',
      href: '/industry/internships/create',
      icon: Plus,
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'Manage Internships',
      description: 'View and edit your internships',
      href: '/industry/internships',
      icon: Briefcase,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Review Applications',
      description: 'Check new applications',
      href: '/industry/applications',
      icon: FileText,
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'View Statistics',
      description: 'Analyze your performance',
      href: '/industry/statistics',
      icon: BarChart3,
      color: 'bg-orange-500 hover:bg-orange-600'
    }
  ];

  const topInternships = [
    {
      id: 1,
      title: 'Software Developer Internship',
      applications: 45,
      selected: 8,
      status: 'Active'
    },
    {
      id: 2,
      title: 'Data Science Internship',
      applications: 32,
      selected: 6,
      status: 'Active'
    },
    {
      id: 3,
      title: 'Marketing Internship',
      applications: 28,
      selected: 5,
      status: 'Active'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Industry Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage your internships and track applications from talented students.</p>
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
                  <p className="text-sm text-gray-500">{activity.internship}</p>
                  <p className="text-xs text-gray-400">{activity.candidate} • {activity.date}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  activity.status === 'New' ? 'bg-blue-100 text-blue-800' :
                  activity.status === 'Selected' ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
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
            <Building2 className="h-5 w-5 text-gray-400" />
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

      {/* Top Internships */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Internships</h2>
        <div className="space-y-3">
          {topInternships.map((internship) => (
            <div key={internship.id} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900">{internship.title}</p>
                <p className="text-xs text-gray-500">{internship.applications} applications • {internship.selected} selected</p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {internship.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default IndustryDashboard;
