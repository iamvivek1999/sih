// Mock Admin Data Service
// Provides realistic data for admin dashboard and pages

export interface MockAdminDashboardStats {
  overview: {
    total_users: number;
    total_students: number;
    total_industries: number;
    total_internships: number;
    active_internships: number;
    total_applications: number;
    successful_allocations: number;
    success_rate: string;
  };
  demographics: {
    gender_distribution: {
      male: number;
      female: number;
      other: number;
    };
    social_category_distribution: {
      general: number;
      obc: number;
      sc: number;
      st: number;
      ews: number;
    };
    rural_urban_distribution: {
      rural: number;
      urban: number;
      rural_percentage: string;
    };
    sector_distribution: {
      [key: string]: number;
    };
  };
  trends: {
    monthly_applications: {
      month: string;
      count: number;
    }[];
  };
}

export interface MockAdminReport {
  id: string;
  title: string;
  description: string;
  type: 'application' | 'demographics' | 'industry' | 'ai' | 'allocation';
  date: string;
  status: 'generated' | 'generating' | 'failed';
  file_url?: string;
  parameters: {
    date_range: string;
    filters: string[];
  };
}

export interface MockSystemHealth {
  database: {
    status: 'healthy' | 'warning' | 'error';
    responseTime: string;
    uptime: string;
    lastCheck: string;
  };
  api: {
    status: 'healthy' | 'warning' | 'error';
    responseTime: string;
    uptime: string;
    lastCheck: string;
  };
  ai: {
    status: 'healthy' | 'warning' | 'error';
    responseTime: string;
    uptime: string;
    lastCheck: string;
  };
  frontend: {
    status: 'healthy' | 'warning' | 'error';
    responseTime: string;
    uptime: string;
    lastCheck: string;
  };
  metrics: {
    cpu_usage: number;
    memory_usage: number;
    disk_usage: number;
  };
  alerts: {
    id: string;
    type: 'info' | 'warning' | 'error';
    message: string;
    timestamp: string;
  }[];
}

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'industry' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  join_date: string;
  last_login: string;
  profile_complete: boolean;
  verification_status: 'verified' | 'pending' | 'rejected';
}

// Sample data
const sampleDashboardStats: MockAdminDashboardStats = {
  overview: {
    total_users: 1247,
    total_students: 1156,
    total_industries: 89,
    total_internships: 234,
    active_internships: 156,
    total_applications: 3456,
    successful_allocations: 892,
    success_rate: '25.8'
  },
  demographics: {
    gender_distribution: {
      male: 678,
      female: 456,
      other: 22
    },
    social_category_distribution: {
      general: 567,
      obc: 234,
      sc: 189,
      st: 123,
      ews: 134
    },
    rural_urban_distribution: {
      rural: 456,
      urban: 700,
      rural_percentage: '39.4'
    },
    sector_distribution: {
      'Technology': 45,
      'Healthcare': 23,
      'Finance': 18,
      'Education': 15,
      'Manufacturing': 12,
      'Retail': 8,
      'Government': 6,
      'Non-profit': 4
    }
  },
  trends: {
    monthly_applications: [
      { month: '2024-01-01', count: 456 },
      { month: '2024-02-01', count: 523 },
      { month: '2024-03-01', count: 489 },
      { month: '2024-04-01', count: 612 },
      { month: '2024-05-01', count: 578 },
      { month: '2024-06-01', count: 634 }
    ]
  }
};

const sampleReports: MockAdminReport[] = [
  {
    id: 'report_1',
    title: 'Monthly Application Report',
    description: 'Comprehensive report of all applications received this month',
    type: 'application',
    date: '2024-01-15',
    status: 'generated',
    file_url: '/reports/monthly_applications_2024_01.pdf',
    parameters: {
      date_range: '2024-01-01 to 2024-01-31',
      filters: ['All applications', 'All statuses']
    }
  },
  {
    id: 'report_2',
    title: 'Student Demographics Report',
    description: 'Analysis of student demographics and distribution',
    type: 'demographics',
    date: '2024-01-10',
    status: 'generated',
    file_url: '/reports/student_demographics_2024_01.pdf',
    parameters: {
      date_range: 'All time',
      filters: ['All students', 'Profile complete only']
    }
  },
  {
    id: 'report_3',
    title: 'Industry Engagement Report',
    description: 'Report on industry participation and internship postings',
    type: 'industry',
    date: '2024-01-08',
    status: 'generated',
    file_url: '/reports/industry_engagement_2024_01.pdf',
    parameters: {
      date_range: '2024-01-01 to 2024-01-31',
      filters: ['Active industries only']
    }
  },
  {
    id: 'report_4',
    title: 'AI Matching Performance Report',
    description: 'Analysis of AI matching algorithm performance',
    type: 'ai',
    date: '2024-01-05',
    status: 'generated',
    file_url: '/reports/ai_performance_2024_01.pdf',
    parameters: {
      date_range: '2024-01-01 to 2024-01-31',
      filters: ['All matches', 'Success rate analysis']
    }
  },
  {
    id: 'report_5',
    title: 'Allocation Fairness Report',
    description: 'Analysis of allocation fairness and affirmative action impact',
    type: 'allocation',
    date: '2024-01-12',
    status: 'generating',
    parameters: {
      date_range: '2024-01-01 to 2024-01-31',
      filters: ['Rural students', 'Social categories']
    }
  }
];

const sampleSystemHealth: MockSystemHealth = {
  database: {
    status: 'healthy',
    responseTime: '12ms',
    uptime: '99.9%',
    lastCheck: '2024-01-15 10:30:00'
  },
  api: {
    status: 'healthy',
    responseTime: '45ms',
    uptime: '99.8%',
    lastCheck: '2024-01-15 10:30:00'
  },
  ai: {
    status: 'healthy',
    responseTime: '120ms',
    uptime: '99.5%',
    lastCheck: '2024-01-15 10:30:00'
  },
  frontend: {
    status: 'healthy',
    responseTime: '25ms',
    uptime: '99.9%',
    lastCheck: '2024-01-15 10:30:00'
  },
  metrics: {
    cpu_usage: 45,
    memory_usage: 26,
    disk_usage: 45
  },
  alerts: [
    {
      id: 'alert_1',
      type: 'info',
      message: 'System backup completed successfully',
      timestamp: '2024-01-15 08:30:00'
    },
    {
      id: 'alert_2',
      type: 'warning',
      message: 'High memory usage detected on AI service',
      timestamp: '2024-01-15 06:45:00'
    },
    {
      id: 'alert_3',
      type: 'info',
      message: 'Database optimization completed',
      timestamp: '2024-01-14 23:15:00'
    }
  ]
};

const sampleUsers: MockUser[] = [
  {
    id: 'user_1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'student',
    status: 'active',
    join_date: '2024-01-10',
    last_login: '2024-01-15',
    profile_complete: true,
    verification_status: 'verified'
  },
  {
    id: 'user_2',
    name: 'Jane Smith',
    email: 'jane.smith@techcorp.com',
    role: 'industry',
    status: 'active',
    join_date: '2024-01-08',
    last_login: '2024-01-14',
    profile_complete: true,
    verification_status: 'verified'
  },
  {
    id: 'user_3',
    name: 'Admin User',
    email: 'admin@pminternship.com',
    role: 'admin',
    status: 'active',
    join_date: '2024-01-01',
    last_login: '2024-01-15',
    profile_complete: true,
    verification_status: 'verified'
  },
  {
    id: 'user_4',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    role: 'student',
    status: 'inactive',
    join_date: '2024-01-05',
    last_login: '2024-01-12',
    profile_complete: false,
    verification_status: 'pending'
  },
  {
    id: 'user_5',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@healthcare.com',
    role: 'industry',
    status: 'active',
    join_date: '2024-01-12',
    last_login: '2024-01-15',
    profile_complete: true,
    verification_status: 'verified'
  },
  {
    id: 'user_6',
    name: 'Alex Kumar',
    email: 'alex.kumar@example.com',
    role: 'student',
    status: 'suspended',
    join_date: '2024-01-03',
    last_login: '2024-01-10',
    profile_complete: true,
    verification_status: 'rejected'
  }
];

export const mockAdminAPI = {
  // Get dashboard stats
  getDashboardStats: async (): Promise<{ data: MockAdminDashboardStats }> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const stats = localStorage.getItem('mock_admin_dashboard');
    if (stats) {
      return { data: JSON.parse(stats) };
    }
    
    localStorage.setItem('mock_admin_dashboard', JSON.stringify(sampleDashboardStats));
    return { data: sampleDashboardStats };
  },

  // Get reports
  getReports: async (params?: any): Promise<{ data: { reports: MockAdminReport[]; pagination: any } }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const reports = localStorage.getItem('mock_admin_reports');
    let currentReports = reports ? JSON.parse(reports) : sampleReports;
    
    // Filter by type if provided
    if (params?.type) {
      currentReports = currentReports.filter((report: MockAdminReport) => report.type === params.type);
    }
    
    return {
      data: {
        reports: currentReports,
        pagination: {
          total_count: currentReports.length,
          page: 1,
          limit: 10
        }
      }
    };
  },

  // Generate report
  generateReport: async (data: { type: string; date_range: string; filters: string[] }): Promise<{ data: MockAdminReport }> => {
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate report generation time
    
    const newReport: MockAdminReport = {
      id: `report_${Date.now()}`,
      title: `${data.type.charAt(0).toUpperCase() + data.type.slice(1)} Report`,
      description: `Generated report for ${data.type} with specified filters`,
      type: data.type as any,
      date: new Date().toISOString().split('T')[0],
      status: 'generated',
      file_url: `/reports/${data.type}_${Date.now()}.pdf`,
      parameters: {
        date_range: data.date_range,
        filters: data.filters
      }
    };
    
    const reports = localStorage.getItem('mock_admin_reports');
    const currentReports = reports ? JSON.parse(reports) : sampleReports;
    currentReports.unshift(newReport);
    localStorage.setItem('mock_admin_reports', JSON.stringify(currentReports));
    
    return { data: newReport };
  },

  // Get system health
  getSystemHealth: async (): Promise<{ data: MockSystemHealth }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const health = localStorage.getItem('mock_system_health');
    if (health) {
      return { data: JSON.parse(health) };
    }
    
    localStorage.setItem('mock_system_health', JSON.stringify(sampleSystemHealth));
    return { data: sampleSystemHealth };
  },

  // Get users
  getUsers: async (params?: any): Promise<{ data: { users: MockUser[]; pagination: any } }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = localStorage.getItem('mock_admin_users');
    let currentUsers = users ? JSON.parse(users) : sampleUsers;
    
    // Filter by role if provided
    if (params?.role && params.role !== 'all') {
      currentUsers = currentUsers.filter((user: MockUser) => user.role === params.role);
    }
    
    // Filter by status if provided
    if (params?.status && params.status !== 'all') {
      currentUsers = currentUsers.filter((user: MockUser) => user.status === params.status);
    }
    
    return {
      data: {
        users: currentUsers,
        pagination: {
          total_count: currentUsers.length,
          page: 1,
          limit: 10
        }
      }
    };
  },

  // Update user status
  updateUserStatus: async (userId: string, status: string): Promise<{ data: MockUser }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = localStorage.getItem('mock_admin_users');
    const currentUsers = users ? JSON.parse(users) : sampleUsers;
    
    const updatedUsers = currentUsers.map((user: MockUser) => 
      user.id === userId ? { ...user, status: status as any } : user
    );
    
    localStorage.setItem('mock_admin_users', JSON.stringify(updatedUsers));
    
    const updatedUser = updatedUsers.find((user: MockUser) => user.id === userId);
    return { data: updatedUser! };
  }
};
