import { useState, useEffect } from 'react';
import { useAuth } from '../../context/useAuth';
import api from '../../services/api';
import { Link } from 'react-router-dom';

export function TrainerClientsPage() {
    const { user } = useAuth();
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchClients = async () => {
            try {
                if (!user?.id) return;
                const res = await api.getTrainerMembers(user.id);
                // getTrainerMembers returns { trainer: {}, members: [], totalMembers: 0 }
                const memberData = res.members || [];
                setClients(memberData.map(m => ({
                    id: m._id,
                    name: m.name,
                    email: m.email,
                    plan: 'Personal Training', // Placeholder
                    progress: Math.floor(Math.random() * 100), // Placeholder
                    sessions: Math.floor(Math.random() * 20), // Placeholder
                    lastSession: 'Recently' // Placeholder
                })));
            } catch (error) {
                console.error('Failed to fetch clients', error);
            } finally {
                setLoading(false);
            }
        };

        fetchClients();
    }, [user]);

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getAvatarColor = (name) => {
        const colors = ['from-blue-400 to-blue-600', 'from-purple-400 to-purple-600', 'from-pink-400 to-pink-600', 'from-cyan-400 to-cyan-600', 'from-orange-400 to-orange-600'];
        return colors[(name?.charCodeAt(0) || 0) % colors.length];
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">My Clients</h1>
                    <p className="text-gray-400 mt-1">Manage and track your client progress</p>
                </div>
                <div className="flex items-stretch rounded-xl h-10 sm:h-12 bg-[#2c4922] w-full sm:w-auto sm:min-w-[280px]">
                    <div className="text-[#9fcb90] flex items-center justify-center pl-4">
                        <span className="material-symbols-outlined">search</span>
                    </div>
                    <input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-[#9fcb90] px-4 text-sm"
                        placeholder="Search clients..."
                    />
                </div>
            </header>

            {/* Mobile Card View */}
            <div className="block md:hidden">
                <div className="flex flex-col gap-3">
                    {filteredClients.map((client) => (
                        <div key={client.id} className="bg-[#152310] rounded-xl p-4 border border-[#3f6831]">
                            <div className="flex items-start gap-3 mb-3">
                                <div className={`size-12 rounded-full bg-gradient-to-br ${getAvatarColor(client.name)} flex items-center justify-center text-white font-bold shrink-0`}>
                                    {client.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-white text-base">{client.name}</p>
                                    <p className="text-gray-400 text-sm">{client.plan}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-primary font-bold">{client.progress}%</p>
                                    <p className="text-gray-500 text-xs">{client.sessions} sessions</p>
                                </div>
                            </div>
                            <div className="w-full bg-[#2c4922] rounded-full h-2 mb-2">
                                <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${client.progress}%` }} />
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-gray-500 text-xs">Last: {client.lastSession}</p>
                                <div className="flex gap-1">
                                    <button className="p-1.5 rounded-full hover:bg-[#2c4922] text-white">
                                        <span className="material-symbols-outlined text-lg">visibility</span>
                                    </button>
                                    <button className="p-1.5 rounded-full hover:bg-[#2c4922] text-white">
                                        <span className="material-symbols-outlined text-lg">chat</span>
                                    </button>
                                    <button className="p-1.5 rounded-full hover:bg-[#2c4922] text-primary">
                                        <span className="material-symbols-outlined text-lg">edit</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredClients.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            {loading ? 'Loading clients...' : 'No clients found matching your search.'}
                        </div>
                    )}
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
                <div className="bg-[#152310] rounded-xl border border-[#3f6831] min-w-[600px]">
                    <table className="w-full">
                        <thead className="border-b border-[#3f6831]">
                            <tr className="bg-[#1f3418]">
                                <th className="px-4 py-3 text-left text-white text-sm font-medium">Client</th>
                                <th className="px-4 py-3 text-left text-white text-sm font-medium">Plan</th>
                                <th className="px-4 py-3 text-left text-white text-sm font-medium">Progress</th>
                                <th className="px-4 py-3 text-left text-white text-sm font-medium hidden lg:table-cell">Sessions</th>
                                <th className="px-4 py-3 text-left text-white text-sm font-medium hidden lg:table-cell">Last Session</th>
                                <th className="px-4 py-3 text-left text-white text-sm font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredClients.map((client, index) => (
                                <tr key={client.id} className={`${index < filteredClients.length - 1 ? 'border-b border-[#3f6831]' : ''} hover:bg-[#1f3418]/50`}>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`size-10 rounded-full bg-gradient-to-br ${getAvatarColor(client.name)} flex items-center justify-center text-white font-bold text-sm`}>
                                                {client.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">{client.name}</p>
                                                <p className="text-gray-400 text-xs">{client.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-300">{client.plan}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 bg-[#2c4922] rounded-full h-2">
                                                <div className="bg-primary h-2 rounded-full" style={{ width: `${client.progress}%` }} />
                                            </div>
                                            <span className="text-primary font-bold text-sm">{client.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-300 hidden lg:table-cell">{client.sessions}</td>
                                    <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{client.lastSession}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex gap-1">
                                            <button className="p-2 rounded-full hover:bg-[#2c4922] text-white">
                                                <span className="material-symbols-outlined text-lg">visibility</span>
                                            </button>
                                            <button className="p-2 rounded-full hover:bg-[#2c4922] text-white">
                                                <span className="material-symbols-outlined text-lg">chat</span>
                                            </button>
                                            <button className="p-2 rounded-full hover:bg-[#2c4922] text-primary">
                                                <span className="material-symbols-outlined text-lg">edit</span>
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
    );
}
