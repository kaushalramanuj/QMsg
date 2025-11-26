import axios from 'axios';
import { setGlobalSessionExpired } from "@/context/SessionContext";
const API_URL = 'http://localhost:8000/api/v1';

interface UserService {
    forgotPassword: (email: string) => Promise<any>;
    verifyOTP: (email: string, otp: string) => Promise<any>;
    resetPassword: (email: string, otp: string, newPassword: string) => Promise<any>;
    changePassword: (oldPassword: string, newPassword: string) => Promise<any>;
    getProfile: () => Promise<any>;
    searchUsers: (query: string) => Promise<any>;
    getUserPublicKey: (userId: string) => Promise<any>;
    deleteAccount: () => Promise<void>;
    getUsers: (skip: number, limit: number) => Promise<any>;
    uploadProfilePhoto: (file: File) => Promise<any>;
}

// Create axios instance with base URL
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

let showSessionModal = false;

api.interceptors.response.use(
    response => response,
    error => {
      if (
        error.response &&
        error.response.status === 401 &&
        !showSessionModal
      ) {
        showSessionModal = true;
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setGlobalSessionExpired(true); // <-- This will show the modal
      }
      return Promise.reject(error);
    }
  );

// Add token to requests if it exists
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth services
export const authService = {
    async login(email: string, password: string) {
        try {
            // Create form data as expected by OAuth2PasswordRequestForm
            const formData = new FormData();
            formData.append('username', email);  // OAuth2 expects 'username' field
            formData.append('password', password);

            const response = await axios.post(`${API_URL}/auth/login`, formData, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            
            if (response.data.access_token) {
                // Store both token and user data
                localStorage.setItem('token', response.data.access_token);
                localStorage.setItem('access_token', response.data.access_token);
                localStorage.setItem('user', JSON.stringify({
                    access_token: response.data.access_token,
                    email: email
                }));
            }
            
            return response.data;
        } catch (error: any) {
            if (error.response) {
                throw new Error(error.response.data.detail || 'Login failed');
            } else if (error.request) {
                throw new Error('No response from server');
            } else {
                throw new Error('Error setting up request');
            }
        }
    },

    async register(username: string, email: string, password: string) {
        try {
            const response = await axios.post(`${API_URL}/auth/register`, {
                username,
                email,
                password
            });
            return response.data;
        } catch (error: any) {
            if (error.response) {
                throw new Error(error.response.data.detail || 'Registration failed');
            } else if (error.request) {
                throw new Error('No response from server');
            } else {
                throw new Error('Error setting up request');
            }
        }
    },

    async getCurrentUser() {
        try {
            const response = await api.get('/auth/me');
            return response.data;
        } catch (error: any) {
            console.error('Error getting current user:', error);
            throw error;
        }
    },

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
    }
};

// Message services - Updated to match your backend API structure
export const messageService = {
    sendMessage: async (recipientId: string, subject: string, content: string) => {
        try {
            const response = await api.post('/messages/send', {
                recipient_id: recipientId,
                subject,
                content,
            });
            return { success: true, message: response.data };
        } catch (error: any) {
            console.error('Error sending message:', error);
            return { 
                success: false, 
                error: error.response?.data?.detail || error.message || 'Failed to send message'
            };
        }
    },

    // Get conversation between current user and another user
    getConversation: async (recipientId: string) => {
        try {
            const response = await api.get(`/messages/conversation/${recipientId}`);
            
            // Log the raw response for debugging
            console.log('Raw API response data:', response.data);
            
            // Your backend returns: { success: true/false, messages: [...], error?: string }
            const backendResponse = response.data;
            
            // Check if backend response has the expected structure
            if (backendResponse && typeof backendResponse === 'object') {
                return {
                    success: backendResponse.success || false,
                    messages: Array.isArray(backendResponse.messages) ? backendResponse.messages : [],
                    error: backendResponse.error || null
                };
            } else {
                // Fallback for unexpected response structure
                console.error('Unexpected response structure:', backendResponse);
                return {
                    success: false,
                    messages: [],
                    error: 'Invalid response format from server'
                };
            }
            
        } catch (error: any) {
            console.error('Error getting conversation:', error);
            return { 
                success: false, 
                messages: [], // Always provide empty array on error
                error: error.response?.data?.detail || error.message || 'Failed to get conversation'
            };
        }
    },

    getInbox: async (skip: number = 0, limit: number = 10) => {
        try {
            const response = await api.get(`/messages/inbox?skip=${skip}&limit=${limit}`);
            return { success: true, data: response.data };
        } catch (error: any) {
            console.error('Error getting inbox:', error);
            return { 
                success: false, 
                error: error.response?.data?.detail || error.message || 'Failed to get inbox'
            };
        }
    },

    getSentMessages: async (skip: number = 0, limit: number = 10) => {
        try {
            const response = await api.get(`/messages/sent?skip=${skip}&limit=${limit}`);
            return { success: true, data: response.data };
        } catch (error: any) {
            console.error('Error getting sent messages:', error);
            return { 
                success: false, 
                error: error.response?.data?.detail || error.message || 'Failed to get sent messages'
            };
        }
    },

    getMessage: async (messageId: string) => {
        try {
            const response = await api.get(`/messages/${messageId}`);
            return { success: true, message: response.data };
        } catch (error: any) {
            console.error('Error getting message:', error);
            return { 
                success: false, 
                error: error.response?.data?.detail || error.message || 'Failed to get message'
            };
        }
    },

    deleteMessage: async (messageId: string) => {
        try {
            await api.delete(`/messages/${messageId}`);
            return { success: true };
        } catch (error: any) {
            console.error('Error deleting message:', error);
            return { 
                success: false, 
                error: error.response?.data?.detail || error.message || 'Failed to delete message'
            };
        }
    },
};

// User services
export const userService: UserService = {
    getProfile: async () => {
        const response = await api.get('/users/me');
        return response.data;
    },

    uploadProfilePhoto: async (file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post('/users/profile/photo', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    getUsers: async (skip: number = 0, limit: number = 50) => {
        try {
            const response = await api.get(`/users/list?skip=${skip}&limit=${limit}`);
            return response.data;
        } catch (error: any) {
            console.error('Error getting users:', error);
            throw error;
        }
    },

    searchUsers: async (query: string) => {
        try {
            const response = await api.get(`/users/search?query=${encodeURIComponent(query)}`);
            return response.data.users || response.data;
        } catch (error: any) {
            console.error('Error searching users:', error);
            throw error;
        }
    },

    getUserPublicKey: async (userId: string) => {
        const response = await api.get(`/users/${userId}/public-key`);
        return response.data;
    },

    forgotPassword: async (email: string) => {
        const response = await api.post('/auth/forgot-password', { email });
        return response.data;
    },

    verifyOTP: async (email: string, otp: string) => {
        const response = await api.post('/auth/verify-otp', { email, otp });
        return response.data;
    },

    resetPassword: async (email: string, otp: string, newPassword: string) => {
        const response = await api.post('/auth/reset-password', {
            email,
            otp,
            new_password: newPassword
        });
        return response.data;
    },

    changePassword: async (oldPassword: string, newPassword: string) => {
        try {
            const response = await api.post('/auth/change-password', {
                old_password: oldPassword,
                new_password: newPassword
            });
            return response.data;
        } catch (error: any) {
            if (error.response) {
                throw new Error(error.response.data.detail || 'Failed to change password');
            }
            throw error;
        }
    },

    deleteAccount: async () => {
        await api.delete('/users/me');
    },
};