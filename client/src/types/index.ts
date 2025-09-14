export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'industry' | 'admin';
  is_active: boolean;
  email_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Student {
  id: string;
  user_id: string;
  phone?: string;
  date_of_birth?: string;
  gender: 'male' | 'female' | 'other';
  education: {
    degree: string;
    field: string;
    institution: string;
    graduation_year: string;
    cgpa?: number;
    percentage?: number;
  };
  skills: string[];
  location_pref: {
    state: string;
    city: string;
    remote_ok: boolean;
    relocate_ok: boolean;
  };
  sector_interests: string[];
  social_category: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  rural_flag: boolean;
  disability: boolean;
  past_participation: boolean;
  resume_url?: string;
  portfolio_url?: string;
  bio?: string;
  expected_stipend?: number;
  availability_start?: string;
  availability_end?: string;
  created_at: string;
  updated_at: string;
}

export interface Industry {
  id: string;
  user_id: string;
  company_name: string;
  sector: string;
  location: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  website?: string;
  description?: string;
  company_size: 'startup' | 'small' | 'medium' | 'large' | 'enterprise';
  established_year?: number;
  contact_person?: string;
  contact_phone?: string;
  contact_email?: string;
  verification_status: 'pending' | 'verified' | 'rejected';
  verification_documents: string[];
  created_at: string;
  updated_at: string;
}

export interface Internship {
  id: string;
  industry_id: string;
  title: string;
  description: string;
  required_skills: string[];
  preferred_skills: string[];
  duration_months: number;
  stipend: number;
  capacity: number;
  filled_positions: number;
  eligibility: {
    min_education: 'diploma' | 'bachelor' | 'master' | 'phd';
    min_cgpa: number;
    max_graduation_year: number;
    specific_requirements: string[];
  };
  location: {
    type: 'office' | 'remote' | 'hybrid';
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  start_date: string;
  application_deadline: string;
  status: 'draft' | 'active' | 'paused' | 'closed' | 'completed';
  benefits: string[];
  responsibilities: string[];
  learning_outcomes: string[];
  application_process: {
    steps: string[];
    requires_portfolio: boolean;
    requires_test: boolean;
  };
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  student_id: string;
  internship_id: string;
  status: 'applied' | 'shortlisted' | 'interview_scheduled' | 'selected' | 'rejected' | 'withdrawn';
  applied_date: string;
  cover_letter?: string;
  additional_documents: string[];
  notes?: string;
  interview_date?: string;
  interview_notes?: string;
  selection_reason?: string;
  rejection_reason?: string;
  ai_match_score?: number;
  ai_ranking?: number;
  created_at: string;
  updated_at: string;
}

export interface AIMatch {
  id: string;
  student_id: string;
  internship_id: string;
  overall_score: number;
  skill_similarity: number;
  location_match: number;
  sector_interest: number;
  affirmative_action_boost: number;
  ranking: number;
  match_reasons: {
    strengths: string[];
    considerations: string[];
    recommendations: string[];
  };
  generated_at: string;
  model_version: string;
}

export interface Recommendation {
  internship_id?: string;
  student_id?: string;
  title?: string;
  name?: string;
  company_name?: string;
  sector?: string;
  location?: any;
  match_score: number;
  skill_similarity: number;
  location_match: number;
  sector_interest: number;
  affirmative_action_boost: number;
  match_reasons: {
    strengths: string[];
    considerations: string[];
    recommendations: string[];
  };
}

export interface DashboardStats {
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
    gender_distribution: Record<string, number>;
    social_category_distribution: Record<string, number>;
    rural_urban_distribution: {
      rural: number;
      urban: number;
      rural_percentage: string;
    };
    sector_distribution: Record<string, number>;
  };
  trends: {
    monthly_applications: Array<{
      month: string;
      count: number;
    }>;
  };
}

export interface FairnessReport {
  period: {
    start_date: string;
    end_date: string;
  };
  overall_stats: {
    total_applications: number;
    total_selected: number;
    overall_selection_rate: string;
  };
  rural_urban_analysis: {
    rural: {
      applications: number;
      selected: number;
      selection_rate: string;
      percentage_of_total: string;
    };
    urban: {
      applications: number;
      selected: number;
      selection_rate: string;
      percentage_of_total: string;
    };
    disparity_ratio: string;
  };
  social_category_analysis: {
    stats: Record<string, number>;
    selected: Record<string, number>;
    selection_rates: Record<string, string>;
  };
  gender_analysis: {
    stats: Record<string, number>;
    selected: Record<string, number>;
    selection_rates: Record<string, string>;
  };
  recommendations: Array<{
    category: string;
    issue: string;
    recommendation: string;
    priority: string;
  }>;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  pagination?: {
    current_page: number;
    total_pages: number;
    total_count: number;
    limit: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}
