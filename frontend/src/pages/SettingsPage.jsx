import { useState, useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import api from '../services/api';

export function SettingsPage() {
    const { user, updateUser } = useAuth();
    const [activeTab, setActiveTab] = useState(user?.role === 'admin' ? 'roles' : 'profile');
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    // Roles Data (Admin Only)
    const [rolesData, setRolesData] = useState([
        { id: 'admin', name: 'Admin', icon: 'admin_panel_settings', users: 0, color: 'primary' },
        { id: 'trainer', name: 'Trainer', icon: 'fitness_center', users: 0, color: 'primary' },
        { id: 'member', name: 'Member', icon: 'person', users: 0, color: 'primary' },
    ]);
    const [selectedRole, setSelectedRole] = useState('trainer');

    // Configurable Permissions
    const [permissions, setPermissions] = useState({
        admin: { all: true },
        trainer: {
            viewMemberProfiles: true,
            editMemberProfiles: true,
            deleteMemberAccounts: false,
            viewAttendanceRecords: true,
            createNewClasses: false,
            manageClassBookings: true
        },
        member: {
            viewMemberProfiles: false,
            viewAttendanceRecords: true
        }
    });

    // Profile Data
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        // Trainer Specific
        bio: user?.bio || '',
        specialization: user?.specialization || '',
        availability: user?.availability || '',
        notificationPreferences: {
            emailNotifications: true,
            pushNotifications: false,
            classReminders: true,
            paymentAlerts: true,
            marketingEmails: false
        }
    });

    // Password Data
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        fetchData();
    }, [user]);

    const fetchData = async () => {
        try {
            // 1. Fetch Profile
            const profileRes = await api.getProfile();
            const userData = profileRes.data || profileRes.user || profileRes;

            setProfileData(prev => ({
                ...prev,
                name: userData.name || '',
                email: userData.email || '',
                phone: userData.phone || '',
                bio: userData.bio || '',
                specialization: userData.specialization || '',
                availability: userData.availability || '',
                notificationPreferences: { ...prev.notificationPreferences, ...userData.notificationPreferences }
            }));

            // 2. Fetch Roles & Permissions (Admin only)
            if (user?.role === 'admin') {
                const [usersRes, permRes] = await Promise.all([
                    api.getUsers(),
                    api.getPermissions()
                ]);

                // Update Role Counts
                const users = usersRes.data?.users || usersRes.users || [];
                const counts = {
                    admin: users.filter(u => u.role === 'admin').length,
                    trainer: users.filter(u => u.role === 'trainer').length,
                    member: users.filter(u => u.role === 'member').length
                };
                setRolesData(prev => prev.map(r => ({ ...r, users: counts[r.id] || 0 })));

                // Update Permissions State 
                // Merge DB permissions with default structure to prevent UI errors
                if (permRes.data) {
                    setPermissions(prev => ({ ...prev, ...permRes.data }));
                }
            }

        } catch (error) {
            console.error('Failed to fetch settings data:', error);
        }
    };

    const showMessage = (msg, isError = false) => {
        if (isError) {
            setErrorMsg(msg);
            setSuccessMsg('');
            setTimeout(() => setErrorMsg(''), 4000);
        } else {
            setSuccessMsg(msg);
            setErrorMsg('');
            setTimeout(() => setSuccessMsg(''), 4000);
        }
    };

    const handleSaveProfile = async () => {
        setLoading(true);
        try {
            const payload = {
                name: profileData.name,
                email: profileData.email,
                phone: profileData.phone,
                notificationPreferences: profileData.notificationPreferences
            };

            if (user?.role === 'trainer') {
                payload.bio = profileData.bio;
                payload.specialization = profileData.specialization;
                payload.availability = profileData.availability;
            }

            const res = await api.updateProfile(payload);
            updateUser(res.data?.user || res.user);
            showMessage('Profile updated successfully!');
        } catch (error) {
            showMessage(error.message || 'Failed to update profile', true);
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async () => {
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            showMessage('New passwords do not match', true);
            return;
        }
        if (passwordData.newPassword.length < 6) {
            showMessage('Password must be at least 6 characters', true);
            return;
        }

        setLoading(true);
        try {
            await api.changePassword(passwordData.currentPassword, passwordData.newPassword);
            showMessage('Password changed successfully!');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            showMessage(error.message || 'Failed to change password', true);
        } finally {
            setLoading(false);
        }
    };

    const handleSavePermissions = async () => {
        setLoading(true);
        try {
            await api.updatePermissions(permissions);
            showMessage('Role permissions updated successfully!');
        } catch (error) {
            showMessage('Failed to update permissions', true);
        } finally {
            setLoading(false);
        }
    }

    const toggleNotification = (key) => {
        setProfileData(prev => ({
            ...prev,
            notificationPreferences: {
                ...prev.notificationPreferences,
                [key]: !prev.notificationPreferences[key]
            }
        }));
    };

    const togglePermission = (key) => {
        if (selectedRole === 'admin') return; // Admins always have full access in this simplified model
        setPermissions(prev => ({
            ...prev,
            [selectedRole]: {
                ...prev[selectedRole],
                [key]: !prev[selectedRole]?.[key]
            }
        }));
    };

    // Tabs Config
    const allTabs = [
        { id: 'roles', label: 'Roles & Permissions', icon: 'shield_person', allowedRoles: ['admin'] },
        { id: 'profile', label: 'Profile', icon: 'person', allowedRoles: ['admin', 'trainer', 'member'] },
        { id: 'notifications', label: 'Notifications', icon: 'notifications', allowedRoles: ['admin', 'trainer', 'member'] },
        { id: 'security', label: 'Security', icon: 'lock', allowedRoles: ['admin', 'trainer', 'member'] },
    ];
    const tabs = allTabs.filter(tab => tab.allowedRoles.includes(user?.role));

    // Define available permission keys for UI generation
    const availablePermissions = [
        { key: 'viewMemberProfiles', label: 'View Member Profiles' },
        { key: 'editMemberProfiles', label: 'Edit Member Profiles' },
        { key: 'deleteMemberAccounts', label: 'Delete Member Accounts' },
        { key: 'viewAttendanceRecords', label: 'View Attendance Records' },
        { key: 'createNewClasses', label: 'Create New Classes' },
        { key: 'manageClassBookings', label: 'Manage Class Bookings' }
    ];

    return (
        <div className="flex flex-col gap-8 w-full">
            {/* Header */}
            <header className="flex flex-wrap justify-between items-center gap-4">
                <div>
                    <h1 className="text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Settings</h1>
                    <p className="text-white/60 mt-1">Manage your account and preferences.</p>
                </div>
            </header>

            {/* Messages */}
            {successMsg && (
                <div className="rounded-xl bg-green-500/10 border border-green-500/20 p-4 text-green-400 flex items-center gap-2">
                    <span className="material-symbols-outlined">check_circle</span>
                    {successMsg}
                </div>
            )}
            {errorMsg && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-red-400 flex items-center gap-2">
                    <span className="material-symbols-outlined">error</span>
                    {errorMsg}
                </div>
            )}

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Tabs Sidebar */}
                <div className="lg:w-64 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap text-left ${activeTab === tab.id
                                ? 'bg-primary/20 text-primary border border-primary/30 font-bold'
                                : 'text-white/60 hover:bg-white/5 hover:text-white border border-transparent font-medium'
                                }`}
                        >
                            <span className="material-symbols-outlined">{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="flex-1 min-w-0">

                    {/* --- ROLES TAB (Admin) --- */}
                    {activeTab === 'roles' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-1 flex flex-col gap-3">
                                <h3 className="text-white font-bold mb-2">System Roles</h3>
                                {rolesData.map(role => (
                                    <div
                                        key={role.id}
                                        onClick={() => setSelectedRole(role.id)}
                                        className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all border ${selectedRole === role.id
                                            ? 'bg-[#2c4922] border-primary'
                                            : 'bg-[#152310] border-transparent hover:border-white/20'
                                            }`}
                                    >
                                        <div className={`flex items-center justify-center rounded-lg size-10 bg-black/20 text-primary`}>
                                            <span className="material-symbols-outlined">{role.icon}</span>
                                        </div>
                                        <div className="flex flex-col flex-1">
                                            <p className="text-white font-bold">{role.name}</p>
                                            <p className="text-white/50 text-xs">{role.users} users</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="lg:col-span-2 bg-[#152310] rounded-xl p-6 border border-[#3f6831]">
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <h2 className="text-white text-xl font-bold mb-1">Permissions: <span className='capitalize'>{selectedRole}</span></h2>
                                        <p className="text-white/50 text-sm">Configure what this role can access.</p>
                                    </div>
                                </div>

                                {selectedRole === 'admin' ? (
                                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg text-primary text-sm flex gap-2">
                                        <span className="material-symbols-outlined">info</span>
                                        Admin role has full access to all system features.
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {availablePermissions.map(item => (
                                                <label key={item.key} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={!!permissions[selectedRole]?.[item.key]}
                                                        onChange={() => togglePermission(item.key)}
                                                        className="w-5 h-5 rounded bg-black/40 border-white/20 text-primary focus:ring-primary focus:ring-offset-0 focus:ring-offset-transparent"
                                                    />
                                                    <span className="text-white/80 text-sm font-medium">{item.label}</span>
                                                </label>
                                            ))}
                                        </div>

                                        <div className="pt-4 mt-4 border-t border-white/10 flex justify-end">
                                            <button
                                                onClick={handleSavePermissions}
                                                disabled={loading}
                                                className="px-6 py-2.5 bg-primary text-[#152310] font-bold rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2 text-sm"
                                            >
                                                {loading ? <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> : null}
                                                Save Permissions
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* --- PROFILE TAB --- */}
                    {activeTab === 'profile' && (
                        <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831]">
                            <h2 className="text-white text-xl font-bold mb-6">Profile Information</h2>
                            <div className="flex flex-col gap-6 max-w-2xl">
                                <label className="flex flex-col gap-2">
                                    <span className="text-white/80 font-medium text-sm">Full Name</span>
                                    <input
                                        value={profileData.name}
                                        onChange={(e) => setProfileData(p => ({ ...p, name: e.target.value }))}
                                        className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                    />
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-white/80 font-medium text-sm">Email Address</span>
                                    <input
                                        type="email"
                                        value={profileData.email}
                                        disabled
                                        className="bg-black/40 border border-white/5 rounded-lg px-4 py-3 text-white/50 cursor-not-allowed"
                                        title="Email cannot be changed directly"
                                    />
                                    <p className="text-white/30 text-xs">Email cannot be changed directly. Contact support.</p>
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-white/80 font-medium text-sm">Phone Number</span>
                                    <input
                                        type="tel"
                                        value={profileData.phone}
                                        onChange={(e) => setProfileData(p => ({ ...p, phone: e.target.value }))}
                                        className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </label>

                                {user?.role === 'trainer' && (
                                    <>
                                        <label className="flex flex-col gap-2">
                                            <span className="text-white/80 font-medium text-sm">Specialization</span>
                                            <input
                                                value={profileData.specialization}
                                                onChange={(e) => setProfileData(p => ({ ...p, specialization: e.target.value }))}
                                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                                placeholder="e.g. Yoga, HIIT, Weight Training"
                                            />
                                        </label>
                                        <label className="flex flex-col gap-2">
                                            <span className="text-white/80 font-medium text-sm">Availability</span>
                                            <input
                                                value={profileData.availability}
                                                onChange={(e) => setProfileData(p => ({ ...p, availability: e.target.value }))}
                                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                                placeholder="e.g. Mon-Fri 9am-5pm"
                                            />
                                        </label>
                                        <label className="flex flex-col gap-2">
                                            <span className="text-white/80 font-medium text-sm">Bio</span>
                                            <textarea
                                                value={profileData.bio}
                                                onChange={(e) => setProfileData(p => ({ ...p, bio: e.target.value }))}
                                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all h-24"
                                                placeholder="Tell us about your experience..."
                                            />
                                        </label>
                                    </>
                                )}
                                <button
                                    onClick={handleSaveProfile}
                                    disabled={loading}
                                    className="self-start px-8 py-3 bg-primary text-[#152310] font-bold rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                                >
                                    {loading ? <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> : null}
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {/* --- NOTIFICATIONS TAB --- */}
                    {activeTab === 'notifications' && (
                        <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831]">
                            <h2 className="text-white text-xl font-bold mb-2">Notification Preferences</h2>
                            <p className="text-white/60 text-sm mb-6">Manage how you want to be notified.</p>

                            <div className="flex flex-col gap-4 max-w-3xl">
                                {[
                                    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
                                    { key: 'pushNotifications', label: 'Push Notifications', desc: 'Browser push notifications (Coming Soon)', disabled: true },
                                    { key: 'classReminders', label: 'Class Reminders', desc: 'Get reminded 1 hour before booked classes' },
                                    { key: 'paymentAlerts', label: 'Payment Alerts', desc: 'Notifications when payments are due or processed' },
                                    { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Receive news, promotions and product updates' }
                                ].map((item) => (
                                    <div key={item.key} className={`flex items-center justify-between p-4 rounded-xl border ${item.disabled ? 'bg-white/5 border-transparent opacity-50' : 'bg-black/20 border-white/5 hover:border-white/10'}`}>
                                        <div>
                                            <p className="text-white font-medium">{item.label}</p>
                                            <p className="text-white/50 text-xs sm:text-sm">{item.desc}</p>
                                        </div>
                                        <label className={`relative inline-flex items-center cursor-pointer ${item.disabled ? 'pointer-events-none' : ''}`}>
                                            <input
                                                type="checkbox"
                                                checked={!!profileData.notificationPreferences?.[item.key]}
                                                onChange={() => toggleNotification(item.key)}
                                                className="sr-only peer"
                                                disabled={item.disabled}
                                            />
                                            <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                        </label>
                                    </div>
                                ))}

                                <div className="mt-4">
                                    <button
                                        onClick={handleSaveProfile}
                                        disabled={loading}
                                        className="px-8 py-3 bg-primary text-[#152310] font-bold rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                                    >
                                        {loading ? <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> : null}
                                        Save Preferences
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- SECURITY TAB --- */}
                    {activeTab === 'security' && (
                        <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831]">
                            <h2 className="text-white text-xl font-bold mb-6">Security Settings</h2>

                            <div className="max-w-2xl flex flex-col gap-8">
                                {/* Change Password */}
                                <div className="flex flex-col gap-4">
                                    <h3 className="text-white font-bold text-lg border-b border-white/10 pb-2">Change Password</h3>

                                    <label className="flex flex-col gap-2">
                                        <span className="text-white/80 font-medium text-sm">Current Password</span>
                                        <input
                                            type="password"
                                            value={passwordData.currentPassword}
                                            onChange={(e) => setPasswordData(d => ({ ...d, currentPassword: e.target.value }))}
                                            className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                            placeholder="Enter current password"
                                        />
                                    </label>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <label className="flex flex-col gap-2">
                                            <span className="text-white/80 font-medium text-sm">New Password</span>
                                            <input
                                                type="password"
                                                value={passwordData.newPassword}
                                                onChange={(e) => setPasswordData(d => ({ ...d, newPassword: e.target.value }))}
                                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                                placeholder="Min 6 characters"
                                            />
                                        </label>
                                        <label className="flex flex-col gap-2">
                                            <span className="text-white/80 font-medium text-sm">Confirm New Password</span>
                                            <input
                                                type="password"
                                                value={passwordData.confirmPassword}
                                                onChange={(e) => setPasswordData(d => ({ ...d, confirmPassword: e.target.value }))}
                                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                                                placeholder="Re-enter new password"
                                            />
                                        </label>
                                    </div>

                                    <button
                                        onClick={handlePasswordChange}
                                        disabled={loading || !passwordData.currentPassword || !passwordData.newPassword}
                                        className="self-start mt-2 px-8 py-3 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all disabled:opacity-50 flex items-center gap-2"
                                    >
                                        {loading ? <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> : null}
                                        Update Password
                                    </button>
                                </div>

                                {/* 2FA Placeholder */}
                                <div className="flex items-center justify-between p-4 rounded-xl border border-white/10 bg-white/5 opacity-70">
                                    <div>
                                        <h3 className="text-white font-bold">Two-Factor Authentication (2FA)</h3>
                                        <p className="text-white/50 text-sm">Add an extra layer of security to your account.</p>
                                    </div>
                                    <span className="text-xs px-2 py-1 bg-white/10 rounded text-white/50">Coming Soon</span>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
