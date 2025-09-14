// Mock Student Data Service
// Provides realistic data for student dashboard and pages

export interface MockStudentProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone?: string;
  date_of_birth?: string;
  gender: 'male' | 'female' | 'other';
  social_category: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  rural_flag: boolean;
  bio?: string;
  education: {
    degree: string;
    field: string;
    institution: string;
    graduation_year: number;
    cgpa: string;
  };
  skills: string[];
  sector_interests: string[];
  location_pref: {
    state: string;
    city: string;
    remote_ok: boolean;
    relocate_ok: boolean;
  };
  expected_stipend: number;
  availability_start?: string;
  availability_end?: string;
  created_at: string;
  updated_at: string;
}

export interface MockInternship {
  id: string;
  title: string;
  company_name: string;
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
  created_at: string;
}

export interface MockRecommendation {
  internship_id: string;
  title: string;
  company_name: string;
  description: string;
  match_score: number;
  skill_similarity: number;
  location_match: number;
  sector_interest: number;
  affirmative_action_boost: number;
  match_reasons: {
    strengths: string[];
    recommendations: string[];
  };
  location: {
    city: string;
    state: string;
    type: 'onsite' | 'remote' | 'hybrid';
  };
  duration_months: number;
  stipend: number;
  sector: string;
  skills_required: string[];
}

export interface MockApplication {
  id: string;
  internship_id: string;
  student_id: string;
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'withdrawn';
  applied_date: string;
  interview_date?: string;
  ai_match_score?: number;
  cover_letter: string;
  notes?: string;
  Internship: MockInternship;
}

export interface MockStatistics {
  total_applications: number;
  success_rate: string;
  status_breakdown: {
    applied: number;
    shortlisted: number;
    selected: number;
    rejected: number;
    withdrawn: number;
  };
  sector_preferences: {
    [key: string]: number;
  };
  location_preferences: {
    [key: string]: number;
  };
  avg_match_score: number;
  top_skills: string[];
}

// Sample data
const sampleStudentProfile: MockStudentProfile = {
  id: 'student_profile_1',
  userId: 'demo_student',
  name: 'Demo Student',
  email: 'student@demo.com',
  phone: '+91 98765 43210',
  date_of_birth: '2000-05-15',
  gender: 'male',
  social_category: 'general',
  rural_flag: false,
  bio: 'Passionate computer science student with a strong interest in web development and machine learning. I enjoy building innovative solutions and learning new technologies.',
  education: {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'Indian Institute of Technology, Delhi',
    graduation_year: 2024,
    cgpa: '8.5/10'
  },
  skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Machine Learning', 'SQL', 'Git', 'AWS'],
  sector_interests: ['Technology', 'Fintech', 'E-commerce', 'Healthcare Tech'],
  location_pref: {
    state: 'Delhi',
    city: 'New Delhi',
    remote_ok: true,
    relocate_ok: true
  },
  expected_stipend: 25000,
  availability_start: '2024-06-01',
  availability_end: '2024-12-31',
  created_at: '2024-01-15T10:00:00Z',
  updated_at: '2024-01-15T10:00:00Z'
};

const sampleInternships: MockInternship[] = [
  {
    id: 'internship_1',
    title: 'Frontend Development Intern',
    company_name: 'TechCorp Solutions',
    description: 'Join our frontend team to build amazing user interfaces using React and modern web technologies.',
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
    created_at: '2024-01-10T10:00:00Z'
  },
  {
    id: 'internship_2',
    title: 'Data Science Intern',
    company_name: 'DataFlow Analytics',
    description: 'Work on real-world data science projects using Python, machine learning, and statistical analysis.',
    requirements: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
    skills_required: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'SQL', 'Jupyter'],
    sector: 'Technology',
    location: {
      city: 'Mumbai',
      state: 'Maharashtra',
      type: 'onsite'
    },
    duration_months: 4,
    stipend: 25000,
    start_date: '2024-07-01',
    application_deadline: '2024-06-15',
    capacity: 3,
    applications_count: 8,
    created_at: '2024-01-12T10:00:00Z'
  },
  {
    id: 'internship_3',
    title: 'Full Stack Development Intern',
    company_name: 'StartupXYZ',
    description: 'Build end-to-end web applications using modern technologies and cloud platforms.',
    requirements: ['Node.js', 'React', 'MongoDB', 'AWS'],
    skills_required: ['Node.js', 'React', 'MongoDB', 'Express', 'AWS', 'Docker'],
    sector: 'Technology',
    location: {
      city: 'Pune',
      state: 'Maharashtra',
      type: 'remote'
    },
    duration_months: 5,
    stipend: 20000,
    start_date: '2024-08-01',
    application_deadline: '2024-07-15',
    capacity: 4,
    applications_count: 15,
    created_at: '2024-01-14T10:00:00Z'
  }
];

const sampleRecommendations: MockRecommendation[] = [
  {
    internship_id: 'internship_1',
    title: 'Frontend Development Intern',
    company_name: 'TechCorp Solutions',
    description: 'Join our frontend team to build amazing user interfaces using React and modern web technologies.',
    match_score: 92.5,
    skill_similarity: 85.0,
    location_match: 70.0,
    sector_interest: 95.0,
    affirmative_action_boost: 0.0,
    match_reasons: {
      strengths: ['Strong React skills', 'JavaScript expertise', 'Git experience'],
      recommendations: ['Perfect match for your frontend skills', 'Great learning opportunity']
    },
    location: {
      city: 'Bangalore',
      state: 'Karnataka',
      type: 'hybrid'
    },
    duration_months: 6,
    stipend: 30000,
    sector: 'Technology',
    skills_required: ['React', 'JavaScript', 'CSS', 'HTML', 'Git']
  },
  {
    internship_id: 'internship_2',
    title: 'Data Science Intern',
    company_name: 'DataFlow Analytics',
    description: 'Work on real-world data science projects using Python, machine learning, and statistical analysis.',
    match_score: 78.3,
    skill_similarity: 80.0,
    location_match: 60.0,
    sector_interest: 90.0,
    affirmative_action_boost: 0.0,
    match_reasons: {
      strengths: ['Python skills', 'Machine Learning knowledge'],
      recommendations: ['Good opportunity to apply ML skills', 'Remote work available']
    },
    location: {
      city: 'Mumbai',
      state: 'Maharashtra',
      type: 'onsite'
    },
    duration_months: 4,
    stipend: 25000,
    sector: 'Technology',
    skills_required: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'SQL', 'Jupyter']
  }
];

const sampleApplications: MockApplication[] = [
  {
    id: 'app_1',
    internship_id: 'internship_1',
    student_id: 'demo_student',
    status: 'shortlisted',
    applied_date: '2024-01-20T10:00:00Z',
    interview_date: '2024-02-15T14:00:00Z',
    ai_match_score: 92.5,
    cover_letter: 'I am excited to apply for the Frontend Development Intern position at TechCorp Solutions. With my strong background in React and JavaScript, I believe I can contribute effectively to your frontend team.',
    notes: 'Candidate shows strong technical skills and good communication.',
    Internship: sampleInternships[0]
  },
  {
    id: 'app_2',
    internship_id: 'internship_2',
    student_id: 'demo_student',
    status: 'applied',
    applied_date: '2024-01-25T10:00:00Z',
    ai_match_score: 78.3,
    cover_letter: 'I am interested in the Data Science Intern position at DataFlow Analytics. My experience with Python and machine learning makes me a suitable candidate for this role.',
    Internship: sampleInternships[1]
  }
];

const sampleStatistics: MockStatistics = {
  total_applications: 8,
  success_rate: '25.0',
  status_breakdown: {
    applied: 3,
    shortlisted: 2,
    selected: 2,
    rejected: 1,
    withdrawn: 0
  },
  sector_preferences: {
    'Technology': 6,
    'Fintech': 1,
    'E-commerce': 1
  },
  location_preferences: {
    'Bangalore': 3,
    'Mumbai': 2,
    'Delhi': 2,
    'Pune': 1
  },
  avg_match_score: 85.2,
  top_skills: ['React', 'JavaScript', 'Python', 'Node.js', 'Machine Learning']
};

export const mockStudentAPI = {
  // Get student profile
  getProfile: async (): Promise<{ data: MockStudentProfile }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const profile = localStorage.getItem('mock_student_profile');
    if (profile) {
      return { data: JSON.parse(profile) };
    }
    
    // Return sample profile if none exists
    localStorage.setItem('mock_student_profile', JSON.stringify(sampleStudentProfile));
    return { data: sampleStudentProfile };
  },

  // Update student profile
  updateProfile: async (data: Partial<MockStudentProfile>): Promise<{ data: MockStudentProfile }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingProfile = localStorage.getItem('mock_student_profile');
    const currentProfile = existingProfile ? JSON.parse(existingProfile) : sampleStudentProfile;
    
    const updatedProfile = {
      ...currentProfile,
      ...data,
      updated_at: new Date().toISOString()
    };
    
    localStorage.setItem('mock_student_profile', JSON.stringify(updatedProfile));
    return { data: updatedProfile };
  },

  // Get recommendations
  getRecommendations: async (): Promise<{ data: { recommendations: MockRecommendation[] } }> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const recommendations = localStorage.getItem('mock_recommendations');
    if (recommendations) {
      return { data: { recommendations: JSON.parse(recommendations) } };
    }
    
    localStorage.setItem('mock_recommendations', JSON.stringify(sampleRecommendations));
    return { data: { recommendations: sampleRecommendations } };
  },

  // Apply for internship
  applyForInternship: async (internshipId: string, data: { cover_letter: string }): Promise<{ data: MockApplication }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const internship = sampleInternships.find(i => i.id === internshipId);
    if (!internship) {
      throw new Error('Internship not found');
    }
    
    const newApplication: MockApplication = {
      id: `app_${Date.now()}`,
      internship_id: internshipId,
      student_id: 'demo_student',
      status: 'applied',
      applied_date: new Date().toISOString(),
      ai_match_score: Math.random() * 20 + 70, // Random score between 70-90
      cover_letter: data.cover_letter,
      Internship: internship
    };
    
    // Add to applications
    const applications = localStorage.getItem('mock_applications');
    const currentApplications = applications ? JSON.parse(applications) : sampleApplications;
    currentApplications.push(newApplication);
    localStorage.setItem('mock_applications', JSON.stringify(currentApplications));
    
    return { data: newApplication };
  },

  // Get applications
  getApplications: async (params?: { status?: string }): Promise<{ data: { applications: MockApplication[]; pagination: any } }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const applications = localStorage.getItem('mock_applications');
    let currentApplications = applications ? JSON.parse(applications) : sampleApplications;
    
    // Filter by status if provided
    if (params?.status) {
      currentApplications = currentApplications.filter((app: MockApplication) => app.status === params.status);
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

  // Withdraw application
  withdrawApplication: async (applicationId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const applications = localStorage.getItem('mock_applications');
    const currentApplications = applications ? JSON.parse(applications) : sampleApplications;
    
    const updatedApplications = currentApplications.map((app: MockApplication) => 
      app.id === applicationId ? { ...app, status: 'withdrawn' } : app
    );
    
    localStorage.setItem('mock_applications', JSON.stringify(updatedApplications));
  },

  // Get statistics
  getStatistics: async (): Promise<{ data: MockStatistics }> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const stats = localStorage.getItem('mock_student_stats');
    if (stats) {
      return { data: JSON.parse(stats) };
    }
    
    localStorage.setItem('mock_student_stats', JSON.stringify(sampleStatistics));
    return { data: sampleStatistics };
  }
};
