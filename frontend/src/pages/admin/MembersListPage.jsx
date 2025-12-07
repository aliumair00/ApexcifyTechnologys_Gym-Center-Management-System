import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function MembersListPage() {
    const navigate = useNavigate();
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [stats, setStats] = useState({ active: 0, total: 0 });

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            setLoading(true);
            // Fetch users with role 'member'
            const response = await api.getUsers({ role: 'member', limit: 100 });
            // Handle different response structures based on previous debugging
            const usersData = response.data || response;
            const fetchedMembers = Array.isArray(usersData) ? usersData : (usersData.users || []);

            setMembers(fetchedMembers);
            setStats({
                active: fetchedMembers.filter(m => m.isActive).length,
                total: fetchedMembers.length
            });
        } catch (error) {
            console.error('Failed to fetch members:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (isActive) => {
        return isActive ? 'bg-primary' : 'bg-red-500';
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric'
        });
    };

    const filteredMembers = members.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filterStatus === 'All'
            ? true
            : filterStatus === 'Active' ? member.isActive
                : !member.isActive;

        return matchesSearch && matchesStatus;
    });

    const handleView = (id) => {
        navigate(`/admin/members/${id}`);
    };

    const handleEdit = (id) => {
        navigate(`/admin/members/${id}/edit`);
    };

    const handleStatusToggle = async (id, currentStatus) => {
        if (!window.confirm(`Are you sure you want to ${currentStatus ? 'deactivate' : 'activate'} this member?`)) return;

        try {
            await api.updateUser(id, { isActive: !currentStatus });
            setMembers(members.map(m => m._id === id ? { ...m, isActive: !currentStatus } : m));
            setStats(prev => ({
                ...prev,
                active: currentStatus ? prev.active - 1 : prev.active + 1
            }));
        } catch (error) {
            console.error('Failed to update status:', error);
            alert('Failed to update member status');
        }
    };

    return (
        <div className="flex flex-col w-full h-full">
            {/* PageHeading - Responsive */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div>
                    <p className="text-white text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Members Management</p>
                    <p className="text-gray-400 text-sm mt-1">{stats.active} active / {stats.total} total members</p>
                </div>
                <button
                    onClick={() => navigate('/admin/members/new')} // Assuming there's a create page or modal logic to be added
                    className="flex items-center justify-center overflow-hidden rounded-full h-9 sm:h-10 px-4 sm:px-5 bg-primary text-background-dark text-xs sm:text-sm font-bold leading-normal tracking-[0.015em] gap-2 hover:opacity-90 transition-opacity"
                >
                    <span className="material-symbols-outlined text-lg sm:text-xl">add</span>
                    <span className="truncate">Add New User</span>
                </button>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 flex-1">
                {/* SearchBar and Filters - Responsive */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                    <div className="flex-grow min-w-0">
                        <label className="flex flex-col h-10 sm:h-12 w-full">
                            <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
                                <div className="text-[#9fcb90] flex border-none bg-[#1f3418] items-center justify-center pl-3 sm:pl-4 rounded-l-xl">
                                    <span className="material-symbols-outlined text-xl sm:text-2xl">search</span>
                                </div>
                                <input
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-white focus:outline-0 focus:ring-0 border-none bg-[#1f3418] h-full placeholder:text-[#9fcb90] px-3 sm:px-4 text-sm sm:text-base font-normal leading-normal"
                                    placeholder="Search by name or email..."
                                />
                            </div>
                        </label>
                    </div>
                    <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-1 sm:pb-0">
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="flex h-10 sm:h-12 shrink-0 items-center justify-center gap-x-1 sm:gap-x-2 rounded-xl bg-[#1f3418] px-3 sm:px-4 text-white text-xs sm:text-sm font-medium hover:bg-[#2c4922] transition-colors appearance-none cursor-pointer outline-none"
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="flex-1 flex items-center justify-center min-h-[200px]">
                        <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
                    </div>
                ) : filteredMembers.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center min-h-[200px] text-gray-400 gap-2">
                        <span className="material-symbols-outlined text-4xl">group_off</span>
                        <p>No members found.</p>
                    </div>
                ) : (
                    <>
                        {/* Mobile Card View */}
                        <div className="block md:hidden">
                            <div className="flex flex-col gap-3">
                                {filteredMembers.map((member) => (
                                    <div key={member._id} className="rounded-xl border border-[#3f6831] bg-[#152310] p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <p className="text-white font-medium text-base">{member.name}</p>
                                                <p className="text-gray-400 text-sm mt-0.5">{member.email}</p>
                                                <p className="text-[#9fcb90] text-xs mt-1">Joined: {formatDate(member.createdAt)}</p>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <span className={`h-2 w-2 rounded-full ${getStatusColor(member.isActive)}`}></span>
                                                <span className="text-white text-xs font-medium">{member.isActive ? 'Active' : 'Inactive'}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-end border-t border-[#3f6831] pt-3 mt-1">
                                            <div className="flex items-center gap-1">
                                                <button
                                                    onClick={() => handleView(member._id)}
                                                    className="p-1.5 rounded-full hover:bg-[#2c4922] transition-colors"
                                                    title="View Profile"
                                                >
                                                    <span className="material-symbols-outlined text-lg text-white">visibility</span>
                                                </button>
                                                <button
                                                    onClick={() => handleEdit(member._id)}
                                                    className="p-1.5 rounded-full hover:bg-[#2c4922] transition-colors"
                                                    title="Edit Member"
                                                >
                                                    <span className="material-symbols-outlined text-lg text-white">edit</span>
                                                </button>
                                                <button
                                                    onClick={() => handleStatusToggle(member._id, member.isActive)}
                                                    className="p-1.5 rounded-full hover:bg-[#2c4922] transition-colors"
                                                    title={member.isActive ? "Deactivate" : "Activate"}
                                                >
                                                    <span className={`material-symbols-outlined text-lg ${member.isActive ? 'text-red-400' : 'text-green-400'}`}>
                                                        {member.isActive ? 'block' : 'check_circle'}
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Desktop Table View */}
                        <div className="hidden md:block w-full overflow-x-auto flex-1 h-0 min-h-[400px]">
                            <div className="flex flex-col h-full overflow-hidden rounded-xl border border-[#3f6831] bg-[#152310] min-w-[600px]">
                                <div className="overflow-y-auto flex-1">
                                    <table className="w-full">
                                        <thead className="sticky top-0 z-10 border-b border-b-[#3f6831] bg-[#1f3418]">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-white text-sm font-medium leading-normal">Name</th>
                                                <th className="px-4 py-3 text-left text-white text-sm font-medium leading-normal">Contact</th>
                                                <th className="px-4 py-3 text-left text-white text-sm font-medium leading-normal">Status</th>
                                                <th className="px-4 py-3 text-left text-white text-sm font-medium leading-normal hidden lg:table-cell">Joined Date</th>
                                                <th className="px-4 py-3 text-left text-white text-sm font-medium leading-normal">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredMembers.map((member) => (
                                                <tr key={member._id} className="border-t border-t-[#3f6831] hover:bg-[#1f3418]/50 transition-colors">
                                                    <td className="px-4 py-3">
                                                        <div className="flex flex-col">
                                                            <span className="text-white text-sm font-medium">{member.name}</span>
                                                            <span className="text-gray-500 text-xs hidden lg:inline-block">ID: {member._id.slice(-6)}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex flex-col">
                                                            <span className="text-[#9fcb90] text-sm">{member.email}</span>
                                                            {member.phone && <span className="text-gray-500 text-xs">{member.phone}</span>}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-2">
                                                            <span className={`h-2 w-2 rounded-full ${getStatusColor(member.isActive)}`}></span>
                                                            <span className="text-white text-sm font-medium">{member.isActive ? 'Active' : 'Inactive'}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-[#9fcb90] text-sm hidden lg:table-cell">{formatDate(member.createdAt)}</td>
                                                    <td className="px-4 py-3">
                                                        <div className="flex items-center gap-1">
                                                            <button
                                                                onClick={() => handleView(member._id)}
                                                                className="p-2 rounded-full hover:bg-[#2c4922] transition-colors"
                                                                title="View Profile"
                                                            >
                                                                <span className="material-symbols-outlined text-lg text-white">visibility</span>
                                                            </button>
                                                            <button
                                                                onClick={() => handleEdit(member._id)}
                                                                className="p-2 rounded-full hover:bg-[#2c4922] transition-colors"
                                                                title="Edit Member"
                                                            >
                                                                <span className="material-symbols-outlined text-lg text-white">edit</span>
                                                            </button>
                                                            <button
                                                                onClick={() => handleStatusToggle(member._id, member.isActive)}
                                                                className="p-2 rounded-full hover:bg-[#2c4922] transition-colors"
                                                                title={member.isActive ? "Deactivate" : "Activate"}
                                                            >
                                                                <span className={`material-symbols-outlined text-lg ${member.isActive ? 'text-red-400' : 'text-green-400'}`}>
                                                                    {member.isActive ? 'block' : 'check_circle'}
                                                                </span>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
