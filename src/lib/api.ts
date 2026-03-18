// API Configuration - Update this URL after deploying your backend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

interface ApiError {
  error: string;
  errors?: Array<{ msg: string; param: string }>;
}

class ApiClient {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('admin_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error((data as ApiError).error || 'An error occurred');
    }

    return data as T;
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('admin_token', token);
    } else {
      localStorage.removeItem('admin_token');
    }
  }

  getToken() {
    return this.token;
  }

  // Auth
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(response.token);
    return response;
  }

  async getMe() {
    return this.request<{ user: AuthResponse['user'] }>('/auth/me');
  }

  logout() {
    this.setToken(null);
  }

  
  // Blog Posts
  async getBlogPosts(params?: { status?: string; category?: string }) {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    // Use the admin endpoint with auth
    return this.request<{ posts: BlogPost[] }>(`/blog${query ? `?${query}` : ''}`);
  }

  async getBlogPost(id: string) {
    return this.request<{ post: BlogPost }>(`/blog/${id}`);
  }

  async createBlogPost(data: Partial<BlogPost>) {
    // Ensure required fields are present
    const postData = {
      ...data,
      // Set default category if not provided
      category: data.category || 'technology',
      // Ensure status is set
      status: data.status || 'draft',
    };
    
    // Remove empty slug to let model generate it
    if (!postData.slug || postData.slug === '') {
      delete postData.slug;
    }
    
    console.log('📝 Creating blog post with data:', postData);
    
    return this.request<{ post: BlogPost }>('/blog', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  async updateBlogPost(id: string, data: Partial<BlogPost>) {
    return this.request<{ post: BlogPost }>(`/blog/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteBlogPost(id: string) {
    return this.request<{ message: string }>(`/blog/${id}`, {
      method: 'DELETE',
    });
  }
  
  // Videos
  async getVideos() {
    return this.request<{ videos: Video[] }>('/videos');
  }

  async getVideo(id: string) {
    return this.request<{ video: Video }>(`/videos/${id}`);
  }

  async createVideo(data: Partial<Video>) {
    return this.request<{ video: Video }>('/videos', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateVideo(id: string, data: Partial<Video>) {
    return this.request<{ video: Video }>(`/videos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteVideo(id: string) {
    return this.request<{ message: string }>(`/videos/${id}`, {
      method: 'DELETE',
    });
  }

  // Jobs
  async getJobs() {
    return this.request<{ jobs: Job[] }>('/jobs');
  }

  async getJob(id: string) {
    return this.request<{ job: Job }>(`/jobs/${id}`);
  }

  async createJob(data: Partial<Job>) {
    return this.request<{ job: Job }>('/jobs', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateJob(id: string, data: Partial<Job>) {
    return this.request<{ job: Job }>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteJob(id: string) {
    return this.request<{ message: string }>(`/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  // Contacts
  async getContacts(status?: string) {
    const query = status ? `?status=${status}` : '';
    return this.request<{ contacts: Contact[]; counts: Record<string, number> }>(`/contact${query}`);
  }

  async getContact(id: string) {
    return this.request<{ contact: Contact }>(`/contact/${id}`);
  }

  async updateContactStatus(id: string, status: string, notes?: string) {
    return this.request<{ contact: Contact }>(`/contact/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, notes }),
    });
  }

  async deleteContact(id: string) {
    return this.request<{ message: string }>(`/contact/${id}`, {
      method: 'DELETE',
    });
  }

  // Settings
  async getSettings() {
    return this.request<{ settings: Setting[] }>('/settings');
  }

  async updateSetting(key: string, value: unknown, category?: string) {
    return this.request<{ setting: Setting }>(`/settings/${key}`, {
      method: 'PUT',
      body: JSON.stringify({ value, category }),
    });
  }

  async initSettings() {
    return this.request<{ message: string }>('/settings/init', {
      method: 'POST',
    });
  }

  // File upload
  async uploadFile(file: File, type: string): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_URL}/settings/upload/${type}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  }
}

// Types
export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  category: string;
  tags: string[];
  author: { _id: string; name: string };
  status: 'draft' | 'published' | 'archived';
  publishedAt?: string;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface Video {
  _id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category: string;
  duration?: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Job {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
  };
  status: 'open' | 'closed' | 'paused';
  applicationEmail?: string;
  applicationUrl?: string;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  notes?: string;
  repliedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Setting {
  _id: string;
  key: string;
  value: unknown;
  category: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export const api = new ApiClient();
