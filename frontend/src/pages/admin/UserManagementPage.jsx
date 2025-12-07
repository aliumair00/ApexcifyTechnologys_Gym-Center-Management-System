import { useState } from 'react';

export function UserManagementPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const users = [
        { id: 1, name: 'Alex Johnson', email: 'alex.j@example.com', role: 'Admin', status: 'Active', lastLogin: '2 hours ago' },
        { id: 2, name: 'Brenda Smith', email: 'brenda.s@example.com', role: 'Trainer', status: 'Active', lastLogin: '1 day ago' },
        { id: 3, name: 'Charles Brown', email: 'charles.b@example.com', role: 'Member', status: 'Inactive', lastLogin: '1 week ago' },
        { id: 4, name: 'Diana Prince', email: 'diana.p@example.com', role: 'Front Desk', status: 'Active', lastLogin: '15 minutes ago' },
    ];

    return (
        <div className="mx-auto max-w-5xl">
            {/* PageHeading */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex flex-col gap-1">
                    <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">User Management</p>
                    <p className="text-[#9fcb90] text-base font-normal leading-normal">Manage all users and their roles within the system.</p>
                </div>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                    <span className="truncate">Add New User </span>
                </button>
            </div>

            {/* SearchBar */}
            <div className="mb-6">
                <label className="flex flex-col min-w-40 h-12 w-full">
                    <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
                        <div className="text-[#9fcb90] flex border-none bg-[#2c4922] items-center justify-center pl-4 rounded-l-xl border-r-0">
                            <span className="material-symbols-outlined text-2xl">search</span>
                        </div>
                        <input
                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-0 focus:ring-0 border-none bg-[#2c4922] h-full placeholder:text-[#9fcb90] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                            placeholder="Search users by name or email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </label>
            </div>

            {/* Table */}
            <div className="mb-6">
                <div className="flex overflow-hidden rounded-xl border border-[#3f6831] bg-[#152310]">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-[#1f3418]">
                                <th className="px-4 py-3 text-white text-sm font-medium leading-normal">Name</th>
                                <th className="px-4 py-3 text-white text-sm font-medium leading-normal">Email</th>
                                <th className="px-4 py-3 text-white text-sm font-medium leading-normal">Role</th>
                                <th className="px-4 py-3 text-white text-sm font-medium leading-normal">Status</th>
                                <th className="px-4 py-3 text-white text-sm font-medium leading-normal">Last Login</th>
                                <th className="px-4 py-3 text-white text-sm font-medium leading-normal">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr key={user.id} className={index < users.length - 1 ? 'border-t border-t-[#3f6831]' : ''}>
                                    <td className="h-[72px] px-4 py-2 text-white text-sm font-normal leading-normal">{user.name}</td>
                                    <td className="h-[72px] px-4 py-2 text-[#9fcb90] text-sm font-normal leading-normal">{user.email}</td>
                                    <td className="h-[72px] px-4 py-2 text-[#9fcb90] text-sm font-normal leading-normal">{user.role}</td>
                                    <td className="h-[72px] px-4 py-2 text-sm font-normal leading-normal">
                                        <span className={`inline-flex items-center justify-center rounded-full h-8 px-4 text-xs font-medium ${user.status === 'Active'
                                                ? 'bg-[#2c4922] text-white'
                                                : 'bg-red-900/50 text-red-300'
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="h-[72px] px-4 py-2 text-[#9fcb90] text-sm font-normal leading-normal">{user.lastLogin}</td>
                                    <td className="h-[72px] px-4 py-2 text-primary/80 hover:text-primary cursor-pointer text-sm font-bold leading-normal tracking-[0.015em]">
                                        Edit
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center pt-6">
                <nav className="flex items-center gap-2">
                    <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-white text-lg">chevron_left</span>
                    </button>
                    {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
                        page === '...' ? (
                            <span key={index} className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-white rounded-full">
                                ...
                            </span>
                        ) : (
                            <button
                                key={index}
                                onClick={() => typeof page === 'number' && setCurrentPage(page)}
                                className={`text-sm font-${currentPage === page ? 'bold' : 'normal'} leading-normal flex size-10 items-center justify-center rounded-full transition-colors ${currentPage === page
                                        ? 'text-background-dark bg-primary'
                                        : 'text-white hover:bg-white/10'
                                    }`}
                            >
                                {page}
                            </button>
                        )
                    ))}
                    <button
                        onClick={() => setCurrentPage(currentPage + 1)}
                        className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                    >
                        <span className="material-symbols-outlined text-white text-lg">chevron_right</span>
                    </button>
                </nav>
            </div>
        </div>
    );
}
