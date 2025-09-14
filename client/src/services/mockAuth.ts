// Mock Authentication Service using localStorage
// This replaces the API calls for frontend-only demo

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'industry' | 'admin';
  is_active: boolean;
  email_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface MockProfile {
  id: string;
  userId: string;
  role: 'student' | 'industry' | 'admin';
  data: any;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'industry';
}

// Generate a simple token
const generateToken = (): string => {
  return 'mock_token_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
};

// Get users from localStorage
const getUsers = (): MockUser[] => {
  const users = localStorage.getItem('mock_users');
  return users ? JSON.parse(users) : [];
};

// Save users to localStorage
const saveUsers = (users: MockUser[]): void => {
  localStorage.setItem('mock_users', JSON.stringify(users));
};

// Get profiles from localStorage
const getProfiles = (): MockProfile[] => {
  const profiles = localStorage.getItem('mock_profiles');
  return profiles ? JSON.parse(profiles) : [];
};

// Save profiles to localStorage
const saveProfiles = (profiles: MockProfile[]): void => {
  localStorage.setItem('mock_profiles', JSON.stringify(profiles));
};

// Hash password (simple implementation for demo)
const hashPassword = (password: string): string => {
  return btoa(password); // Simple base64 encoding for demo
};

// Verify password
const verifyPassword = (password: string, hashedPassword: string): boolean => {
  return btoa(password) === hashedPassword;
};

export const mockAuthAPI = {
  // Register a new user
  register: async (data: RegisterData): Promise<{ data: { user: MockUser; token: string } }> => {
    const users = getUsers();
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser: MockUser = {
      id: 'user_' + Date.now(),
      name: data.name,
      email: data.email,
      role: data.role,
      is_active: true,
      email_verified: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Store user with hashed password
    const userWithPassword = {
      ...newUser,
      password: hashPassword(data.password),
    };

    users.push(userWithPassword as any);
    saveUsers(users);

    // Generate token
    const token = generateToken();
    localStorage.setItem('token', token);
    localStorage.setItem('current_user_id', newUser.id);
    localStorage.setItem('user_role', newUser.role);

    return {
      data: {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          is_active: newUser.is_active,
          email_verified: newUser.email_verified,
          created_at: newUser.created_at,
          updated_at: newUser.updated_at,
        },
        token,
      },
    };
  },

  // Login user
  login: async (email: string, password: string): Promise<{ data: { user: MockUser; profile: MockProfile | null; token: string } }> => {
    const users = getUsers();
    const profiles = getProfiles();
    
    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const userWithPassword = user as any;
    if (!verifyPassword(password, userWithPassword.password)) {
      throw new Error('Invalid email or password');
    }

    // Find profile
    const profile = profiles.find(p => p.userId === user.id);

    // Generate token
    const token = generateToken();
    localStorage.setItem('token', token);
    localStorage.setItem('current_user_id', user.id);
    localStorage.setItem('user_role', user.role);

    return {
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_active: user.is_active,
          email_verified: user.email_verified,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
        profile: profile || null,
        token,
      },
    };
  },

  // Get user profile
  getProfile: async (): Promise<{ data: { user: MockUser; profile: MockProfile | null } }> => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }

    const users = getUsers();
    const profiles = getProfiles();
    
    // Find user by token (simplified - in real app, decode JWT)
    const userId = localStorage.getItem('current_user_id');
    if (!userId) {
      throw new Error('User not found');
    }

    const user = users.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }

    const profile = profiles.find(p => p.userId === user.id);

    return {
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_active: user.is_active,
          email_verified: user.email_verified,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
        profile: profile || null,
      },
    };
  },

  // Update profile
  updateProfile: async (data: any): Promise<{ data: { profile: MockProfile } }> => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found');
    }

    const profiles = getProfiles();
    const userId = localStorage.getItem('current_user_id');
    if (!userId) {
      throw new Error('User not found');
    }

    let profile = profiles.find(p => p.userId === userId);
    
    if (profile) {
      // Update existing profile
      profile.data = { ...profile.data, ...data };
      profile.updatedAt = new Date().toISOString();
    } else {
      // Create new profile
      profile = {
        id: 'profile_' + Date.now(),
        userId,
        role: data.role || 'student',
        data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      profiles.push(profile);
    }

    saveProfiles(profiles);

    return {
      data: { profile },
    };
  },

  // Logout
  logout: async (): Promise<void> => {
    localStorage.removeItem('token');
    localStorage.removeItem('current_user_id');
    localStorage.removeItem('user_role');
  },
};

// Initialize with some demo users
export const initializeMockAuth = () => {
  const users = getUsers();
  if (users.length === 0) {
    // Add demo users
    const demoUsers = [
      {
        id: 'demo_student',
        name: 'Demo Student',
        email: 'student@demo.com',
        role: 'student' as const,
        password: hashPassword('password123'),
        is_active: true,
        email_verified: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'demo_industry',
        name: 'Demo Industry',
        email: 'industry@demo.com',
        role: 'industry' as const,
        password: hashPassword('password123'),
        is_active: true,
        email_verified: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: 'demo_admin',
        name: 'Demo Admin',
        email: 'admin@demo.com',
        role: 'admin' as const,
        password: hashPassword('password123'),
        is_active: true,
        email_verified: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];

    saveUsers(demoUsers as any);
  }
};
