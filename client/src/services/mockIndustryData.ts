// Mock Industry Data Service
// Provides realistic data for industry dashboard and pages

export interface MockIndustryProfile {
  id: string;
  userId: string;
  company_name: string;
  description: string;
  sector: string;
  company_size: 'startup' | 'small' | 'medium' | 'large' | 'enterprise';
  established_year: number;
  location: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  website?: string;
  contact_person?: string;
  contact_phone?: string;
  contact_email?: string;
  verification_status: 'pending' | 'verified' | 'rejected';
  verification_documents: string[];
  created_at: string;
  updated_at: string;
}

export interface MockIndustryInternship {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  skills_required: string[];
  sector: string;
  location: {
    city: string;
    state: string;
    type: 'onsite' | 'remote' | 'hybrid';
  };
  duration_months: number;
  stipend: number;
  start_date: string;
  application_deadline: string;
  capacity: number;
  applications_count: number;
  status: 'active' | 'paused' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface MockIndustryApplication {
  id: string;
  student_id: string;
  internship_id: string;
  student_name: string;
  student_email: string;
  applied_date: string;
  status: 'applied' | 'shortlisted' | 'interview_scheduled' | 'selected' | 'rejected';
  match_score: number;
  cover_letter: string;
  resume_url?: string;
  interview_date?: string;
  notes?: string;
  Internship: MockIndustryInternship;
}

export interface MockIndustryStatistics {
  total_internships: number;
  active_internships: number;
  total_applications: number;
  shortlisted_candidates: number;
  selected_candidates: number;
  average_match_score: number;
  monthly_trends: {
    month: string;
    applications: number;
    shortlisted: number;
    selected: number;
  }[];
  top_internships: {
    title: string;
    applications: number;
    match_score: number;
  }[];
  application_sources: {
    source: string;
    count: number;
    percentage: number;
  }[];
}

// Sample data
const sampleIndustryProfile: MockIndustryProfile = {
  id: 'industry_profile_1',
  userId: 'demo_industry',
  company_name: 'TechCorp Solutions',
  description: 'A leading technology company specializing in innovative software solutions and digital transformation services. We are committed to fostering talent and providing meaningful internship opportunities.',
  sector: 'Technology',
  company_size: 'medium',
  established_year: 2015,
  location: {
    address: '123 Tech Park, Sector 5',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    country: 'India'
  },
  website: 'https://techcorp-solutions.com',
  contact_person: 'Sarah Johnson',
  contact_phone: '+91 98765 43210',
  contact_email: 'hr@techcorp-solutions.com',
  verification_status: 'verified',
  verification_documents: ['Company Registration Certificate', 'GST Certificate', 'PAN Card'],
  created_at: '2024-01-10T10:00:00Z',
  updated_at: '2024-01-10T10:00:00Z'
};

const sampleInternships: MockIndustryInternship[] = [
  {
    id: 'internship_1',
    title: 'Frontend Development Intern',
    description: 'Join our frontend team to build amazing user interfaces using React and modern web technologies. You will work on real projects and gain hands-on experience.',
    requirements: ['React', 'JavaScript', 'CSS', 'Git'],
    skills_required: ['React', 'JavaScript', 'CSS', 'HTML', 'Git'],
    sector: 'Technology',
    location: {
      city: 'Bangalore',
      state: 'Karnataka',
      type: 'hybrid'
    },
    duration_months: 6,
    stipend: 30000,
    start_date: '2024-06-01',
    application_deadline: '2024-05-15',
    capacity: 5,
    applications_count: 12,
    status: 'active',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    id: 'internship_2',
    title: 'Backend Development Intern',
    description: 'Work on server-side development using Node.js and databases. Learn about API development and cloud technologies.',
    requirements: ['Node.js', 'JavaScript', 'SQL', 'Git'],
    skills_required: ['Node.js', 'Express', 'MongoDB', 'SQL', 'Git'],
    sector: 'Technology',
    location: {
      city: 'Bangalore',
      state: 'Karnataka',
      type: 'onsite'
    },
    duration_months: 4,
    stipend: 25000,
    start_date: '2024-07-01',
    application_deadline: '2024-06-15',
    capacity: 3,
    applications_count: 8,
    status: 'active',
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    id: 'internship_3',
    title: 'Data Science Intern',
    description: 'Work on data analysis and machine learning projects. Gain experience with Python, pandas, and statistical modeling.',
    requirements: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
    skills_required: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SQL'],
    sector: 'Technology',
    location: {
      city: 'Bangalore',
      state: 'Karnataka',
      type: 'remote'
    },
    duration_months: 5,
    stipend: 20000,
    start_date: '2024-08-01',
    application_deadline: '2024-07-15',
    capacity: 4,
    applications_count: 15,
    status: 'paused',
    created_at: '2024-01-14T10:00:00Z',
    updated_at: '2024-01-14T10:00:00Z'
  }
];

const sampleApplications: MockIndustryApplication[] = [
  {
    id: 'app_1',
    student_id: 'student_1',
    internship_id: 'internship_1',
    student_name: 'John Doe',
    student_email: 'john.doe@example.com',
    applied_date: '2024-01-20T10:00:00Z',
    status: 'shortlisted',
    match_score: 92.5,
    cover_letter: 'I am excited to apply for the Frontend Development Intern position at TechCorp Solutions. With my strong background in React and JavaScript, I believe I can contribute effectively to your frontend team.',
    resume_url: '/resumes/john_doe_resume.pdf',
    interview_date: '2024-02-15T14:00:00Z',
    notes: 'Candidate shows strong technical skills and good communication.',
    Internship: sampleInternships[0]
  },
  {
    id: 'app_2',
    student_id: 'student_2',
    internship_id: 'internship_1',
    student_name: 'Jane Smith',
    student_email: 'jane.smith@example.com',
    applied_date: '2024-01-18T10:00:00Z',
    status: 'applied',
    match_score: 87.3,
    cover_letter: 'I am interested in the Frontend Development Intern position. I have experience with React and modern web technologies.',
    resume_url: '/resumes/jane_smith_resume.pdf',
    Internship: sampleInternships[0]
  },
  {
    id: 'app_3',
    student_id: 'student_3',
    internship_id: 'internship_2',
    student_name: 'Mike Johnson',
    student_email: 'mike.johnson@example.com',
    applied_date: '2024-01-15T10:00:00Z',
    status: 'interview_scheduled',
    match_score: 89.1,
    cover_letter: 'I am applying for the Backend Development Intern position. My experience with Node.js and databases makes me a suitable candidate.',
    resume_url: '/resumes/mike_johnson_resume.pdf',
    interview_date: '2024-02-10T10:00:00Z',
    Internship: sampleInternships[1]
  }
];

const sampleStatistics: MockIndustryStatistics = {
  total_internships: 8,
  active_internships: 6,
  total_applications: 156,
  shortlisted_candidates: 45,
  selected_candidates: 12,
  average_match_score: 87,
  monthly_trends: [
    { month: 'Jan', applications: 45, shortlisted: 12, selected: 3 },
    { month: 'Feb', applications: 52, shortlisted: 15, selected: 4 },
    { month: 'Mar', applications: 38, shortlisted: 10, selected: 2 },
    { month: 'Apr', applications: 61, shortlisted: 18, selected: 5 },
    { month: 'May', applications: 48, shortlisted: 14, selected: 3 },
    { month: 'Jun', applications: 55, shortlisted: 16, selected: 4 }
  ],
  top_internships: [
    { title: 'Frontend Development Intern', applications: 45, match_score: 92 },
    { title: 'Backend Development Intern', applications: 38, match_score: 89 },
    { title: 'Data Science Intern', applications: 32, match_score: 85 },
    { title: 'UI/UX Design Intern', applications: 28, match_score: 88 }
  ],
  application_sources: [
    { source: 'Direct Application', count: 89, percentage: 57 },
    { source: 'AI Recommendations', count: 45, percentage: 29 },
    { source: 'Referrals', count: 22, percentage: 14 }
  ]
};

export const mockIndustryAPI = {
  // Get industry profile
  getProfile: async (): Promise<{ data: MockIndustryProfile }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const profile = localStorage.getItem('mock_industry_profile');
    if (profile) {
      return { data: JSON.parse(profile) };
    }
    
    localStorage.setItem('mock_industry_profile', JSON.stringify(sampleIndustryProfile));
    return { data: sampleIndustryProfile };
  },

  // Update industry profile
  updateProfile: async (data: Partial<MockIndustryProfile>): Promise<{ data: MockIndustryProfile }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingProfile = localStorage.getItem('mock_industry_profile');
    const currentProfile = existingProfile ? JSON.parse(existingProfile) : sampleIndustryProfile;
    
    const updatedProfile = {
      ...currentProfile,
      ...data,
      updated_at: new Date().toISOString()
    };
    
    localStorage.setItem('mock_industry_profile', JSON.stringify(updatedProfile));
    return { data: updatedProfile };
  },

  // Get internships
  getInternships: async (params?: any): Promise<{ data: { internships: MockIndustryInternship[]; pagination: any } }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const internships = localStorage.getItem('mock_industry_internships');
    let currentInternships = internships ? JSON.parse(internships) : sampleInternships;
    
    // Filter by status if provided
    if (params?.status) {
      currentInternships = currentInternships.filter((internship: MockIndustryInternship) => internship.status === params.status);
    }
    
    return {
      data: {
        internships: currentInternships,
        pagination: {
          total_count: currentInternships.length,
          page: 1,
          limit: 10
        }
      }
    };
  },

  // Create internship
  createInternship: async (data: Omit<MockIndustryInternship, 'id' | 'created_at' | 'updated_at' | 'applications_count'>): Promise<{ data: MockIndustryInternship }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newInternship: MockIndustryInternship = {
      ...data,
      id: `internship_${Date.now()}`,
      applications_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    const internships = localStorage.getItem('mock_industry_internships');
    const currentInternships = internships ? JSON.parse(internships) : sampleInternships;
    currentInternships.push(newInternship);
    localStorage.setItem('mock_industry_internships', JSON.stringify(currentInternships));
    
    return { data: newInternship };
  },

  // Get applications
  getApplications: async (params?: any): Promise<{ data: { applications: MockIndustryApplication[]; pagination: any } }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const applications = localStorage.getItem('mock_industry_applications');
    let currentApplications = applications ? JSON.parse(applications) : sampleApplications;
    
    // Filter by status if provided
    if (params?.status) {
      currentApplications = currentApplications.filter((app: MockIndustryApplication) => app.status === params.status);
    }
    
    return {
      data: {
        applications: currentApplications,
        pagination: {
          total_count: currentApplications.length,
          page: 1,
          limit: 10
        }
      }
    };
  },

  // Update application status
  updateApplicationStatus: async (applicationId: string, data: { status: string; notes?: string }): Promise<{ data: MockIndustryApplication }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const applications = localStorage.getItem('mock_industry_applications');
    const currentApplications = applications ? JSON.parse(applications) : sampleApplications;
    
    const updatedApplications = currentApplications.map((app: MockIndustryApplication) => 
      app.id === applicationId 
        ? { 
            ...app, 
            status: data.status,
            notes: data.notes || app.notes,
            updated_at: new Date().toISOString()
          } 
        : app
    );
    
    localStorage.setItem('mock_industry_applications', JSON.stringify(updatedApplications));
    
    const updatedApp = updatedApplications.find((app: MockIndustryApplication) => app.id === applicationId);
    return { data: updatedApp! };
  },

  // Get statistics
  getStatistics: async (): Promise<{ data: MockIndustryStatistics }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const stats = localStorage.getItem('mock_industry_stats');
    if (stats) {
      return { data: JSON.parse(stats) };
    }
    
    localStorage.setItem('mock_industry_stats', JSON.stringify(sampleStatistics));
    return { data: sampleStatistics };
  }
};
