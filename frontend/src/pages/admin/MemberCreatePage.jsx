import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function MemberCreatePage() {
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        passwordConfirm: '',
        role: 'Admin', // Default to Admin as per screenshot provided by user, or let backend validation handle it. 
        // Actually, screenshot shows "Admin" selected.
        isActive: true
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.passwordConfirm) {
            alert('Passwords do not match');
            return;
        }

        setSubmitting(true);
        try {
            await api.createUser({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role.toLowerCase(),
                isActive: formData.isActive
            });
            alert('User created successfully');
            navigate('/admin/members');
        } catch (error) {
            console.error('Failed to create user:', error);
            alert(error.message || 'Failed to create user');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/admin/members')}
                        className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-white text-2xl">arrow_back</span>
                    </button>
                    <div className="flex flex-col gap-1">
                        <p className="text-white text-2xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Add New User</p>
                        <p className="text-[#9fcb90] text-sm sm:text-base font-normal leading-normal">Create a new user profile and assign a role.</p>
                    </div>
                </div>
            </div>

            <div className="bg-[#152310] border border-[#3f6831] rounded-xl p-4 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-white text-sm font-medium mb-2" htmlFor="fullName">Full Name</label>
                            <input
                                id="fullName"
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full rounded-lg bg-[#2c4922] border-none text-white placeholder:text-[#9fcb90] focus:ring-2 focus:ring-primary h-12 px-4 outline-none transition-shadow"
                                placeholder="e.g. Alex Johnson"
                            />
                        </div>
                        <div>
                            <label className="block text-white text-sm font-medium mb-2" htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full rounded-lg bg-[#2c4922] border-none text-white placeholder:text-[#9fcb90] focus:ring-2 focus:ring-primary h-12 px-4 outline-none transition-shadow"
                                placeholder="e.g. alex.j@example.com"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-white text-sm font-medium mb-2" htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                required
                                minLength={6}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full rounded-lg bg-[#2c4922] border-none text-white placeholder:text-[#9fcb90] focus:ring-2 focus:ring-primary h-12 px-4 outline-none transition-shadow"
                                placeholder="Enter a secure password"
                            />
                        </div>
                        <div>
                            <label className="block text-white text-sm font-medium mb-2" htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                id="confirmPassword"
                                type="password"
                                required
                                minLength={6}
                                value={formData.passwordConfirm}
                                onChange={(e) => setFormData({ ...formData, passwordConfirm: e.target.value })}
                                className="w-full rounded-lg bg-[#2c4922] border-none text-white placeholder:text-[#9fcb90] focus:ring-2 focus:ring-primary h-12 px-4 outline-none transition-shadow"
                                placeholder="Re-enter password"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-white text-sm font-medium mb-2" htmlFor="role">Role</label>
                        <select
                            id="role"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="w-full rounded-lg bg-[#2c4922] border-none text-white focus:ring-2 focus:ring-primary h-12 px-4 outline-none transition-shadow appearance-none cursor-pointer"
                        >
                            <option value="Admin">Admin</option>
                            <option value="Trainer">Trainer</option>
                            <option value="Member">Member</option>
                            <option value="Front Desk">Front Desk</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-white text-sm font-medium mb-2">Status</label>
                        <div className="flex items-center space-x-4">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    checked={formData.isActive === true}
                                    onChange={() => setFormData({ ...formData, isActive: true })}
                                    className="accent-primary w-4 h-4 bg-[#2c4922] border-none focus:ring-primary cursor-pointer"
                                />
                                <span className="ml-2 text-white">Active</span>
                            </label>
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="status"
                                    checked={formData.isActive === false}
                                    onChange={() => setFormData({ ...formData, isActive: false })}
                                    className="accent-primary w-4 h-4 bg-[#2c4922] border-none focus:ring-primary cursor-pointer"
                                />
                                <span className="ml-2 text-white">Inactive</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end items-center gap-4 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/admin/members')} // Or back to wherever they came from
                            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-transparent text-white text-sm font-bold leading-normal tracking-[0.015em] border-2 border-primary/50 hover:border-primary transition-colors"
                        >
                            <span className="truncate">Cancel</span>
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="truncate">{submitting ? 'Creating...' : 'Create User'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
