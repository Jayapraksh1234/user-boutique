/**
 * API Service for communicating with the backend
 */

import LocalStorageService from './localStorage';

// Backend API base URL - update this based on your backend setup
const API_BASE_URL = 'htt.//localhost:8080/api';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiService {
  private authToken: string | null = null;

  constructor() {
    // Load auth token from localStorage on initialization
    this.authToken = LocalStorageService.getAuthToken();
  }

  // Helper method to get headers
  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }

    return headers;
  }

  // Helper method for making API calls
  private async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      // Check if it's a network error (backend is down)
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        throw new Error('Unable to connect to the server. Please check if the backend is running.');
      }
      throw error;
    }
  }

  // Authentication Methods
  async signin(credentials: { email: string; password: string }) {
    try {
      const response = await this.request<{ user: any; token: string }>('/auth/signin', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });

      if (response.token) {
        this.authToken = response.token;
        LocalStorageService.saveAuthToken(response.token);
      }

      if (response.user) {
        LocalStorageService.saveUser(response.user);
      }

      return response;
    } catch (error: any) {
      console.error('Sign in error:', error);
      throw error;
    }
  }

  async signup(userData: {
    email: string;
    password: string;
    name: string;
    phone: string;
  }) {
    try {
      const response = await this.request<{ user: any; token?: string; message: string }>(
        '/auth/signup',
        {
          method: 'POST',
          body: JSON.stringify(userData),
        }
      );

      return response;
    } catch (error: any) {
      console.error('Sign up error:', error);
      throw error;
    }
  }

  signout() {
    this.authToken = null;
    LocalStorageService.clearAuthToken();
    LocalStorageService.clearUser();
  }

  getAuthToken(): string | null {
    return this.authToken;
  }

  clearAuthToken() {
    this.authToken = null;
    LocalStorageService.clearAuthToken();
  }

  async getUserProfile() {
    try {
      const response = await this.request<{ profile: any }>('/auth/profile');
      return response;
    } catch (error: any) {
      console.error('Get user profile error:', error);
      throw error;
    }
  }

  // Health Check
  async checkHealth() {
    try {
      const response = await this.request('/health');
      return response;
    } catch (error: any) {
      console.error('Health check error:', error);
      throw error;
    }
  }

  // Measurement Methods
  async analyzeMeasurements(measurements: any) {
    try {
      const response = await this.request<{ recommendation: any }>(
        '/measurements/analyze',
        {
          method: 'POST',
          body: JSON.stringify(measurements),
        }
      );
      return response;
    } catch (error: any) {
      console.error('Analyze measurements error:', error);
      throw error;
    }
  }

  // Tailor Methods
  async findTailors(measurements: any) {
    try {
      const response = await this.request<{ tailors: any[] }>('/tailors/match', {
        method: 'POST',
        body: JSON.stringify(measurements),
      });
      return response;
    } catch (error: any) {
      console.error('Find tailors error:', error);
      throw error;
    }
  }

  async getTailorById(tailorId: string) {
    try {
      const response = await this.request<{ tailor: any }>(`/tailors/${tailorId}`);
      return response;
    } catch (error: any) {
      console.error('Get tailor error:', error);
      throw error;
    }
  }

  // Order Methods
  async createOrder(orderData: any) {
    try {
      const response = await this.request<{ order: any }>('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
      return response;
    } catch (error: any) {
      console.error('Create order error:', error);
      throw error;
    }
  }

  async getOrders() {
    try {
      const response = await this.request<{ orders: any[] }>('/orders');
      return response;
    } catch (error: any) {
      console.error('Get orders error:', error);
      throw error;
    }
  }

  async getOrderById(orderId: string) {
    try {
      const response = await this.request<{ order: any }>(`/orders/${orderId}`);
      return response;
    } catch (error: any) {
      console.error('Get order error:', error);
      throw error;
    }
  }

  async updateOrderStatus(orderId: string, status: string) {
    try {
      const response = await this.request<{ order: any }>(`/orders/${orderId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      });
      return response;
    } catch (error: any) {
      console.error('Update order status error:', error);
      throw error;
    }
  }
}

// Export singleton instance
export default new ApiService();
