import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import api from '../../services/api';

export function SignupPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'member'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const response = await api.signup(formData);

            if (response.success) {
                // Clear any stored tokens (don't auto-login)
                api.clearTokens();
                localStorage.removeItem('fitpulse_user');

                // Show success message
                setSuccess('Account created successfully! Redirecting to login...');

                // Redirect to login after 2 seconds
                setTimeout(() => {
                    navigate('/login', {
                        state: {
                            message: 'Account created successfully! Please login.',
                            email: formData.email
                        }
                    });
                }, 2000);
            }
        } catch (err) {
            setError(err.message || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyles = "flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r border-0 bg-transparent p-4 text-base font-normal leading-normal text-white placeholder:text-gray-500 focus:ring-0 focus:outline-none [&:-webkit-autofill]:bg-transparent [&:-webkit-autofill]:shadow-[0_0_0px_1000px_#1a2e14_inset] [&:-webkit-autofill]:text-white [&:-webkit-autofill]:[-webkit-text-fill-color:white]";
    const iconContainerStyles = "flex items-center justify-center rounded-l bg-gradient-to-r from-primary/20 to-transparent px-4 text-primary border-r border-primary/30";
    const inputWrapperStyles = "flex w-full flex-1 items-stretch rounded-xl bg-[#1a2e14]/80 border border-primary/30 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 focus-within:border-primary focus-within:shadow-lg focus-within:shadow-primary/20";

    return (
        <div
            className="relative flex min-h-screen w-full flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4"
            style={{
                backgroundImage: `linear-gradient(rgba(20, 34, 16, 0.85) 0%, rgba(20, 34, 16, 1) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAtfGndyh7DUV1WW17Wmw47LEqzkJZTga-VUjC1YaWtulIN3VwtfcCdJ10mOW158YVlB14cvr5eJU1ChmaFjz3EPfk0pJNrD8b8Y0VzWHHUz_CONTf6f4PmRT_G02iQNnfAm71KWoleqTAmkjtiJZmBSYJmvT7CaI_4onf5xRDLnRXBr8N4vibxyBUMmf1_5_6hcbjrbtKni2lej7ie5YjXb5FMo3uAOWeVNODaBWM4-PKa-vthPOHjUeN-td6C6TCrxeTit_sXIXs')`
            }}
        >
            <div className="w-full max-w-md space-y-6 rounded-2xl bg-gradient-to-b from-[#1a2e14]/90 to-[#0d1a08]/95 p-8 shadow-2xl backdrop-blur-md border border-primary/20">
                <div className="text-center">
                    <h1 className="text-4xl font-black leading-tight tracking-tight text-white">
                        Create Account
                    </h1>
                    <h2 className="mt-2 text-base font-normal leading-normal text-gray-400">
                        Join FitPulse and start your journey.
                    </h2>
                </div>

                {/* Success Message */}
                {success && (
                    <div className="rounded-xl bg-gradient-to-r from-green-500/20 to-green-600/10 border border-green-500/50 p-4 text-center text-green-200 flex items-center justify-center gap-2 animate-pulse">
                        <span className="material-symbols-outlined text-green-400">check_circle</span>
                        {success}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="rounded-xl bg-gradient-to-r from-red-500/20 to-red-600/10 border border-red-500/50 p-4 text-center text-red-200 flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-red-400">error</span>
                        {error}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        {/* Full Name */}
                        <label className="flex flex-col gap-2">
                            <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">person</span>
                                Full Name
                            </p>
                            <div className={inputWrapperStyles}>
                                <div className={iconContainerStyles}>
                                    <span className="material-symbols-outlined text-xl">person</span>
                                </div>
                                <input
                                    className={inputStyles}
                                    placeholder="Enter your full name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    disabled={loading || success}
                                />
                            </div>
                        </label>

                        {/* Email */}
                        <label className="flex flex-col gap-2">
                            <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">mail</span>
                                Email Address
                            </p>
                            <div className={inputWrapperStyles}>
                                <div className={iconContainerStyles}>
                                    <span className="material-symbols-outlined text-xl">mail</span>
                                </div>
                                <input
                                    className={inputStyles}
                                    placeholder="you@example.com"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    disabled={loading || success}
                                />
                            </div>
                        </label>

                        {/* Password */}
                        <label className="flex flex-col gap-2">
                            <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">lock</span>
                                Password
                            </p>
                            <div className={inputWrapperStyles}>
                                <div className={iconContainerStyles}>
                                    <span className="material-symbols-outlined text-xl">lock</span>
                                </div>
                                <input
                                    className={inputStyles}
                                    placeholder="Min 6 characters"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    disabled={loading || success}
                                />
                            </div>
                        </label>

                        {/* Role */}
                        <label className="flex flex-col gap-2">
                            <p className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">badge</span>
                                Role
                            </p>
                            <div className={inputWrapperStyles}>
                                <div className={iconContainerStyles}>
                                    <span className="material-symbols-outlined text-xl">badge</span>
                                </div>
                                <select
                                    className={`${inputStyles} cursor-pointer appearance-none pr-10`}
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    disabled={loading || success}
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2346f20d'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                        backgroundRepeat: 'no-repeat',
                                        backgroundPosition: 'right 12px center',
                                        backgroundSize: '20px'
                                    }}
                                >
                                    <option value="member" className="bg-[#1a2e14] text-white">Member</option>
                                    <option value="trainer" className="bg-[#1a2e14] text-white">Trainer</option>
                                    <option value="admin" className="bg-[#1a2e14] text-white">Admin</option>
                                </select>
                            </div>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || success}
                        className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-primary to-[#3dd00a] p-4 text-base font-bold leading-normal tracking-wide text-background-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                Creating account...
                            </span>
                        ) : success ? (
                            <span className="flex items-center gap-2">
                                <span className="material-symbols-outlined">check</span>
                                Account Created!
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                <span className="material-symbols-outlined">person_add</span>
                                Sign Up
                            </span>
                        )}
                    </button>

                    <div className="relative flex items-center justify-center py-2">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-white/10"></div>
                        </div>
                        <div className="relative bg-[#152310] px-4 text-sm text-gray-500">Or continue with</div>
                    </div>

                    <button type="button" className="flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 text-base font-medium leading-normal text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                        <img
                            alt="Google logo"
                            className="h-6 w-6"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYjb9S1cZFvWAHplFxwmaLkqP0yNVTlh4PXH6K2IBbN8FseQ_CMW6mSdCKPp2qzNAsHg15G90OAUMDSgorJ9_S0M2wCzoBHsRSlFk87gclYVmmBQtaRyO1ih_ozVWyKpKwWiZE4kLh8k9nA-z09zetFeUn4mtd3bAmjR0fpY6fJm7RvlFvSJ-2YijmIseFNyTHrkbw_iWnqiHftCiZCB3E7h1-f3-gxFfqSyO6aEXFBOep9L_DaqohxFnT9lOiuY7QJfKu1wuqLkY"
                        />
                        <span className="truncate">Continue with Google</span>
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500">
                    Already have an account? <Link className="font-medium text-primary hover:underline hover:text-primary/80 transition-colors" to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}
