import { useState } from 'react';

export function RolesPermissionsPage() {
    const [selectedRole, setSelectedRole] = useState('Trainer');
    const [searchQuery, setSearchQuery] = useState('');

    const roles = [
        { id: 1, name: 'Admin', users: 3, icon: 'admin_panel_settings' },
        { id: 2, name: 'Trainer', users: 12, icon: 'fitness_center' },
        { id: 3, name: 'Front Desk', users: 5, icon: 'desk' },
        { id: 4, name: 'Member', users: 247, icon: 'person' },
    ];

    const [permissions, setPermissions] = useState({
        viewMemberProfiles: true,
        editMemberProfiles: true,
        deleteMemberAccounts: false,
        viewAttendanceRecords: true,
        createNewClasses: true,
        manageClassBookings: true,
        editClassSchedules: false,
        viewFinancialReports: false,
        manageMemberPayments: false,
        issueRefunds: false,
    });

    const togglePermission = (key) => {
        setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="max-w-7xl mx-auto">
            <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">User Roles & Permissions</h1>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal">Define roles and control what users can see and do within FitPulse.</p>
                </div>
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-[#2c4922] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#3a5f2d] gap-2 transition-colors">
                    <span className="material-symbols-outlined text-base">add</span>
                    <span className="truncate">Create New Role</span>
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Roles List */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div>
                        <label className="flex flex-col min-w-40 h-12 w-full">
                            <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
                                <div className="text-[#9fcb90] flex border-none bg-[#152310] items-center justify-center pl-4 rounded-l-xl border-r-0">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input
                                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-0 border-none bg-[#152310] h-full placeholder:text-[#9fcb90] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                                    placeholder="Find a role..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </label>
                    </div>

                    <div className="flex flex-col gap-2">
                        {roles.map((role) => (
                            <div
                                key={role.id}
                                onClick={() => setSelectedRole(role.name)}
                                className={`flex items-center gap-4 p-4 min-h-[72px] justify-between rounded-xl cursor-pointer transition-all ${selectedRole === role.name
                                        ? 'bg-[#2c4922] border-2 border-primary'
                                        : 'bg-[#152310] border-2 border-primary/0 hover:border-primary/50'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`text-primary flex items-center justify-center rounded-lg shrink-0 size-12 ${selectedRole === role.name ? 'bg-[#152310]' : 'bg-[#2c4922]'
                                        }`}>
                                        <span className="material-symbols-outlined">{role.icon}</span>
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <p className="text-white text-base font-medium leading-normal">{role.name}</p>
                                        <p className="text-[#9fcb90] text-sm font-normal leading-normal">{role.users} users</p>
                                    </div>
                                </div>
                                <button className="text-[#9fcb90] hover:text-white text-2xl font-medium leading-normal">...</button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Permissions Panel */}
                <div className="lg:col-span-2 bg-[#152310] rounded-xl p-6 flex flex-col">
                    <div className="flex-grow">
                        <h2 className="text-white text-2xl font-bold mb-1">Editing Permissions for {selectedRole}</h2>
                        <p className="text-[#9fcb90] text-sm mb-6">Select the permissions this role should have.</p>
                        <div className="space-y-6">
                            {/* Member Management */}
                            <div className="flex flex-col gap-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-white font-semibold text-lg">Member Management</h3>
                                    <button className="text-xs font-bold text-primary hover:underline">SELECT ALL</button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">View member profiles</span>
                                        <input
                                            checked={permissions.viewMemberProfiles}
                                            onChange={() => togglePermission('viewMemberProfiles')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Edit member profiles</span>
                                        <input
                                            checked={permissions.editMemberProfiles}
                                            onChange={() => togglePermission('editMemberProfiles')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Delete member accounts</span>
                                        <input
                                            checked={permissions.deleteMemberAccounts}
                                            onChange={() => togglePermission('deleteMemberAccounts')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">View attendance records</span>
                                        <input
                                            checked={permissions.viewAttendanceRecords}
                                            onChange={() => togglePermission('viewAttendanceRecords')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                </div>
                            </div>
                            <div className="w-full h-px bg-[#2c4922]"></div>

                            {/* Class & Schedule Management */}
                            <div className="flex flex-col gap-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-white font-semibold text-lg">Class & Schedule Management</h3>
                                    <button className="text-xs font-bold text-primary hover:underline">SELECT ALL</button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Create new classes</span>
                                        <input
                                            checked={permissions.createNewClasses}
                                            onChange={() => togglePermission('createNewClasses')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Manage class bookings</span>
                                        <input
                                            checked={permissions.manageClassBookings}
                                            onChange={() => togglePermission('manageClassBookings')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Edit class schedules</span>
                                        <input
                                            checked={permissions.editClassSchedules}
                                            onChange={() => togglePermission('editClassSchedules')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                </div>
                            </div>
                            <div className="w-full h-px bg-[#2c4922]"></div>

                            {/* Billing & Revenue */}
                            <div className="flex flex-col gap-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-white font-semibold text-lg">Billing & Revenue</h3>
                                    <button className="text-xs font-bold text-primary hover:underline">SELECT ALL</button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">View financial reports</span>
                                        <input
                                            checked={permissions.viewFinancialReports}
                                            onChange={() => togglePermission('viewFinancialReports')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Manage member payments</span>
                                        <input
                                            checked={permissions.manageMemberPayments}
                                            onChange={() => togglePermission('manageMemberPayments')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer">
                                        <span className="text-white text-sm">Issue refunds</span>
                                        <input
                                            checked={permissions.issueRefunds}
                                            onChange={() => togglePermission('issueRefunds')}
                                            className="h-5 w-5 rounded-md bg-[#2c4922] border-[#9fcb90] text-primary focus:ring-primary focus:ring-offset-[#152310]"
                                            type="checkbox"
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 pt-6 border-t border-[#2c4922] flex justify-end gap-3">
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-transparent text-white text-sm font-bold leading-normal tracking-[0.015em] border border-transparent hover:border-white/50 transition-colors">
                            <span className="truncate">Cancel</span>
                        </button>
                        <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-[#152310] text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                            <span className="truncate">Save Changes</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
