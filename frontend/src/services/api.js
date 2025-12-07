// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * API Client for FitPulse Backend
 */
class ApiClient {
    constructor() {
        this.baseUrl = API_BASE_URL;
    }

    /**
     * Get stored access token
     */
    getToken() {
        const tokens = localStorage.getItem('fitpulse_tokens');
        if (tokens) {
            return JSON.parse(tokens).accessToken;
        }
        return null;
    }

    /**
     * Get stored refresh token
     */
    getRefreshToken() {
        const tokens = localStorage.getItem('fitpulse_tokens');
        if (tokens) {
            return JSON.parse(tokens).refreshToken;
        }
        return null;
    }

    /**
     * Store tokens
     */
    setTokens(accessToken, refreshToken) {
        localStorage.setItem('fitpulse_tokens', JSON.stringify({ accessToken, refreshToken }));
    }

    /**
     * Clear tokens
     */
    clearTokens() {
        localStorage.removeItem('fitpulse_tokens');
    }

    /**
     * Make API request
     */
    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const token = this.getToken();

        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` }),
                ...options.headers,
            },
            ...options,
        };

        if (config.body && typeof config.body === 'object') {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                // Handle token expiration
                if (response.status === 401 && data.message === 'Token expired') {
                    const refreshed = await this.refreshToken();
                    if (refreshed) {
                        // Retry the original request
                        return this.request(endpoint, options);
                    }
                }
                throw new Error(data.message || 'API request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    /**
     * Refresh access token
     */
    async refreshToken() {
        const refreshToken = this.getRefreshToken();
        if (!refreshToken) return false;

        try {
            const response = await fetch(`${this.baseUrl}/auth/refresh-token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ refreshToken }),
            });

            const data = await response.json();

            if (data.success) {
                this.setTokens(data.data.accessToken, data.data.refreshToken);
                return true;
            }
        } catch (error) {
            console.error('Token refresh failed:', error);
        }

        this.clearTokens();
        return false;
    }

    // ==================== AUTH ====================

    async signup(userData) {
        return this.request('/auth/signup', {
            method: 'POST',
            body: userData,
        });
    }

    async login(email, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: { email, password },
        });
    }

    async logout() {
        const refreshToken = this.getRefreshToken();
        await this.request('/auth/logout', {
            method: 'POST',
            body: { refreshToken },
        });
        this.clearTokens();
    }

    async forgotPassword(email) {
        return this.request('/auth/forgot-password', {
            method: 'POST',
            body: { email },
        });
    }

    async resetPassword(token, password) {
        return this.request('/auth/reset-password', {
            method: 'POST',
            body: { token, password },
        });
    }

    async changePassword(currentPassword, newPassword) {
        return this.request('/auth/change-password', {
            method: 'POST',
            body: { currentPassword, newPassword }
        });
    }

    // ==================== USERS ====================

    async getProfile() {
        return this.request('/users/profile');
    }

    async updateProfile(data) {
        return this.request('/users/profile', {
            method: 'PUT',
            body: data,
        });
    }

    async getUsers(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/users${query ? `?${query}` : ''}`);
    }

    async getUser(id) {
        return this.request(`/users/${id}`);
    }

    async updateUser(id, data) {
        return this.request(`/users/${id}`, {
            method: 'PUT',
            body: data,
        });
    }

    async deleteUser(id) {
        return this.request(`/users/${id}`, {
            method: 'DELETE',
        });
    }

    async createUser(data) {
        return this.request('/users', {
            method: 'POST',
            body: data,
        });
    }

    async createMember(data) {
        return this.request('/users/members', {
            method: 'POST',
            body: data,
        });
    }

    async assignTrainer(memberId, trainerId) {
        return this.request(`/users/members/${memberId}/assign-trainer`, {
            method: 'PUT',
            body: { trainerId },
        });
    }

    // ==================== TRAINERS ====================

    async getTrainers(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/trainers${query ? `?${query}` : ''}`);
    }

    async createTrainer(data) {
        return this.request('/trainers', {
            method: 'POST',
            body: data,
        });
    }

    async getTrainerMembers(trainerId) {
        return this.request(`/trainers/${trainerId}/members`);
    }

    // ==================== PLANS ====================

    async getWorkoutPlans(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/plans/workout${query ? `?${query}` : ''}`);
    }

    async createWorkoutPlan(data) {
        return this.request('/plans/workout', {
            method: 'POST',
            body: data,
        });
    }

    async getDietPlans(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/plans/diet${query ? `?${query}` : ''}`);
    }

    async createDietPlan(data) {
        return this.request('/plans/diet', {
            method: 'POST',
            body: data,
        });
    }

    async assignPlan(planId, memberId, type) {
        return this.request('/plans/assign', {
            method: 'PUT',
            body: { planId, memberId, type },
        });
    }

    async getMemberPlans(memberId) {
        return this.request(`/plans/member/${memberId}`);
    }

    // ==================== CLASSES ====================

    async getClasses(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/classes${query ? `?${query}` : ''}`);
    }

    async createClass(data) {
        return this.request('/classes', {
            method: 'POST',
            body: data,
        });
    }

    async bookClass(classId) {
        return this.request('/classes/book', {
            method: 'POST',
            body: { classId },
        });
    }

    async cancelBooking(classId) {
        return this.request(`/classes/${classId}/cancel`, {
            method: 'DELETE',
        });
    }

    // ==================== ATTENDANCE ====================

    async generateQR(memberId) {
        return this.request(`/attendance/qr/${memberId}`);
    }

    async markAttendance(memberId, method = 'qr_code') {
        return this.request('/attendance/mark', {
            method: 'POST',
            body: { memberId, method },
        });
    }

    async getAttendanceHistory(memberId, params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/attendance/history/${memberId}${query ? `?${query}` : ''}`);
    }

    async getTodayAttendance() {
        return this.request('/attendance/today');
    }

    // ==================== PAYMENTS ====================

    async createCheckout(plan, billingCycle) {
        return this.request('/payment/checkout', {
            method: 'POST',
            body: { plan, billingCycle },
        });
    }

    async getPaymentHistory(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/payment/history${query ? `?${query}` : ''}`);
    }

    async getRevenueStats(period = '90') {
        const query = new URLSearchParams({ period }).toString();
        return this.request(`/payment/stats?${query}`);
    }

    // ==================== SUBSCRIPTIONS ====================

    async getActiveSubscription() {
        return this.request('/subscription/active');
    }

    async getSubscriptionHistory(memberId) {
        return this.request(`/subscription/history/${memberId}`);
    }

    async cancelSubscription(subscriptionId) {
        return this.request(`/subscription/${subscriptionId}/cancel`, {
            method: 'PUT',
        });
    }
    async updatePermissions(permissions) {
        return this.request('/settings/permissions', {
            method: 'PUT',
            body: permissions
        });
    }

    async getPermissions() {
        return this.request('/settings/permissions');
    }
}

// Export singleton instance
export const api = new ApiClient();
export default api;
