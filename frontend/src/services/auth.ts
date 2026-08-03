import axios from 'axios';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '../types/auth';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await axios.post(`${BASE_URL}/auth/login`, credentials);
    const data: AuthResponse = response.data;
    
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.user));

    return data;
  }

  async register(credentials: RegisterCredentials): Promise<User> {
    const response = await axios.post(`${BASE_URL}/auth/register`, credentials);
    return response.data;
  }

  async logout(): Promise<void> {
    const refreshToken = localStorage.getItem('refreshToken');
    const token = localStorage.getItem('accessToken');

    if (refreshToken || token) {
      try {
        await axios.post(
          `${BASE_URL}/auth/logout`,
          { refreshToken },
          { headers: token ? { Authorization: `Bearer ${token}` } : {} }
        );
      } catch (err) {
        console.error('Logout error on server', err);
      }
    }

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }
}

export const authService = new AuthService();
