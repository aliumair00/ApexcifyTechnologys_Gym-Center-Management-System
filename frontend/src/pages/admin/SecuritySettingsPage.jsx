import { useState } from 'react';

export function SecuritySettingsPage() {
    const [currentPassword, setCurrentPassword] = useState('••••••••••••');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

    const sessions = [
        { id: 1, device: 'macOS, Chrome', location: 'Los Angeles, CA', time: 'Now', isCurrent: true, icon: 'desktop_mac' },
        { id: 2, device: 'iPhone 15 Pro', location: 'Los Angeles, CA', time: '2 hours ago', isCurrent: false, icon: 'phone_iphone' },
    ];

    const activityLog = [
        { id: 1, action: 'Successful login', date: 'April 28, 2024, 10:00 AM', ip: '192.168.1.1' },
        { id: 2, action: 'Password changed', date: 'April 27, 2024, 3:15 PM', ip: '10.0.0.5' },
        { id: 3, action: '2FA enabled', date: 'April 27, 2024, 3:10 PM', ip: '10.0.0.5' },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <header className="flex flex-wrap justify-between gap-3 mb-10">
                <div className="flex min-w-72 flex-col gap-3">
                    <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Security Settings</p>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal">Manage your account security, password, and active sessions.</p>
                </div>
            </header>

            <div className="flex flex-col gap-8">
                {/* Password Management Section */}
                <section className="bg-[#152310] p-6 rounded-xl border border-[#2c4922]">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4">Password Management</h2>
                    <div className="flex flex-wrap items-end gap-4">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-sm font-medium leading-normal pb-2">Current Password</p>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-12 placeholder:text-[#9fcb90] px-4 text-base font-normal leading-normal"
                                placeholder="Enter your current password"
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                            />
                        </label>
                    </div>
                    <div className="flex flex-wrap items-end gap-4 mt-4">
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-sm font-medium leading-normal pb-2">New Password</p>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-12 placeholder:text-[#9fcb90] px-4 text-base font-normal leading-normal"
                                placeholder="Enter new password"
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </label>
                        <label className="flex flex-col min-w-40 flex-1">
                            <p className="text-white text-sm font-medium leading-normal pb-2">Confirm New Password</p>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#3f6831] bg-[#1f3418] focus:border-primary h-12 placeholder:text-[#9fcb90] px-4 text-base font-normal leading-normal"
                                placeholder="Confirm new password"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </label>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-primary text-[#152310] text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                            <span className="truncate">Change Password</span>
                        </button>
                    </div>
                </section>

                {/* Two-Factor Authentication Section */}
                <section className="bg-[#152310] p-6 rounded-xl border border-[#2c4922]">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-2">Two-Factor Authentication (2FA)</h2>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal mb-4">Add an extra layer of security to your account.</p>
                    <div className="flex items-center justify-between p-4 bg-[#1f3418] rounded-lg">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-[#00FFFF]">shield</span>
                            <p className="text-white font-medium">Enable 2FA</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                checked={twoFactorEnabled}
                                onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                                className="sr-only peer"
                                type="checkbox"
                            />
                            <div className="w-11 h-6 bg-[#3f6831] rounded-full peer peer-focus:ring-2 peer-focus:ring-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                </section>

                {/* Active Sessions Section */}
                <section className="bg-[#152310] p-6 rounded-xl border border-[#2c4922]">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-2">Active Sessions</h2>
                            <p className="text-[#9fcb90] text-base font-normal leading-normal">This is a list of devices that have logged into your account.</p>
                        </div>
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-red-600/20 text-red-400 border border-red-600/50 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-red-600/30 transition-colors">
                            <span className="truncate">Log Out All Devices</span>
                        </button>
                    </div>
                    <ul className="space-y-3">
                        {sessions.map((session) => (
                            <li key={session.id} className="flex items-center justify-between p-3 bg-[#1f3418] rounded-lg">
                                <div className="flex items-center gap-4">
                                    <span className={`material-symbols-outlined text-3xl ${session.isCurrent ? 'text-[#00FFFF]' : 'text-white/80'}`}>{session.icon}</span>
                                    <div>
                                        <p className="text-white font-medium">
                                            {session.device}
                                            {session.isCurrent && <span className="text-primary font-bold text-xs ml-1">(Current session)</span>}
                                        </p>
                                        <p className="text-[#9fcb90] text-sm">{session.location} · {session.time}</p>
                                    </div>
                                </div>
                                {!session.isCurrent && (
                                    <button className="text-white/60 hover:text-white transition-colors text-sm font-medium">Log out</button>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Activity Log Section */}
                <section className="bg-[#152310] p-6 rounded-xl border border-[#2c4922]">
                    <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-4">Activity Log</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-[#3f6831]">
                                    <th className="p-3 text-sm font-semibold text-white/70">Action</th>
                                    <th className="p-3 text-sm font-semibold text-white/70">Date & Time</th>
                                    <th className="p-3 text-sm font-semibold text-white/70">IP Address</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activityLog.map((activity, index) => (
                                    <tr key={activity.id} className={index < activityLog.length - 1 ? 'border-b border-[#2c4922]' : ''}>
                                        <td className="p-3 text-white">{activity.action}</td>
                                        <td className="p-3 text-[#9fcb90]">{activity.date}</td>
                                        <td className="p-3 text-[#9fcb90]">{activity.ip}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
}
