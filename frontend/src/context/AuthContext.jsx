import { useState } from 'react';
import { AuthContext } from './authContextValue';
import api from '../services/api';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('fitpulse_user');
        if (!storedUser) return null;
        try {
            const parsed = JSON.parse(storedUser);
            return parsed ?? null;
        } catch {
            localStorage.removeItem('fitpulse_user');
            return null;
        }
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const persistUser = (u) => {
        if (u && typeof u === 'object') {
            try {
                localStorage.setItem('fitpulse_user', JSON.stringify(u));
            } catch {
                localStorage.removeItem('fitpulse_user');
            }
        } else {
            localStorage.removeItem('fitpulse_user');
        }
    };

    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.login(email, password);
            if (response.success) {
                const userData = response.data?.user ?? null;
                // Store tokens
                api.setTokens(response.data.accessToken, response.data.refreshToken);
                // Store user
                setUser(userData);
                persistUser(userData);
                return { success: true, user: userData };
            }
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    const signup = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.signup(userData);
            if (response.success) {
                const user = response.data?.user ?? null;
                // Store tokens
                api.setTokens(response.data.accessToken, response.data.refreshToken);
                // Store user
                setUser(user);
                persistUser(user);
                return { success: true, user };
            }
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await api.logout();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            setUser(null);
            localStorage.removeItem('fitpulse_user');
            api.clearTokens();
        }
    };

    const forgotPassword = async (email) => {
        setLoading(true);
        try {
            const response = await api.forgotPassword(email);
            return { success: true, message: response.message };
        } catch (err) {
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    const resetPassword = async (token, password) => {
        setLoading(true);
        try {
            const response = await api.resetPassword(token, password);
            return { success: true, message: response.message };
        } catch (err) {
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            login,
            signup,
            logout,
            forgotPassword,
            resetPassword,
            loading,
            error,
            updateUser: (userData) => {
                setUser(userData);
                persistUser(userData);
            }
        }}>
            {children}
        </AuthContext.Provider>
    );
}
