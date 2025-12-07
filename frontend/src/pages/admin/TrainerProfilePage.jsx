import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function TrainerProfilePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [trainer, setTrainer] = useState(null);
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Fetch trainer details
                const userResponse = await api.getUser(id);
                setTrainer(userResponse.data || userResponse);

                // Fetch trainer's clients
                try {
                    const clientsResponse = await api.getTrainerMembers(id);
                    setClients(clientsResponse.data || clientsResponse.members || []);
                } catch (clientError) {
                    console.warn('Failed to fetch clients:', clientError);
                    setClients([]);
                }

            } catch (error) {
                console.error('Failed to fetch trainer data:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchData();
        }
    }, [id]);

    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[500px]">
                <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
            </div>
        );
    }

    if (!trainer) {
        return (
            <div className="text-center py-12 text-white/60">
                <p>Trainer not found.</p>
                <button onClick={() => navigate('/admin/trainers')} className="text-primary hover:underline mt-4">Back to Trainers</button>
            </div>
        );
    }

    return (
        <div className="relative flex h-auto w-full flex-col group/design-root overflow-x-hidden font-display">
            <div className="flex h-full grow flex-col">
                <main className="flex flex-1 justify-center py-8">
                    <div className="flex flex-col w-full max-w-6xl flex-1 gap-8">
                        {/* Profile Header */}
                        <div className="flex p-4 @container border-b border-white/10 pb-8">
                            <div className="flex w-full flex-col gap-6 @[520px]:flex-row @[520px]:justify-between @[520px]:items-center">
                                <div className="flex gap-6 items-center">
                                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 sm:h-32 sm:w-32 ring-4 ring-primary/50 flex items-center justify-center bg-gradient-to-br from-primary to-primary/50 text-white text-3xl font-bold overflow-hidden">
                                        {trainer.avatar ? (
                                            <img src={trainer.avatar} alt={trainer.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.textContent = getInitials(trainer.name) }} />
                                        ) : getInitials(trainer.name)}
                                    </div>
                                    <div className="flex flex-col justify-center">
                                        <p className="text-white text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.015em]">{trainer.name}</p>
                                        <p className="text-white/70 text-base sm:text-lg font-normal leading-normal">{trainer.specialization || 'Fitness Trainer'}</p>
                                        <div className={`mt-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium w-fit ${trainer.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {trainer.isActive ? 'Active' : 'Inactive'}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex w-full max-w-[480px] gap-3 @[480px]:w-auto mt-4 sm:mt-0">
                                    <button
                                        onClick={() => navigate(`/admin/trainers/${trainer._id || trainer.id}/edit`)}
                                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-white/10 hover:bg-white/20 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] flex-1 @[480px]:flex-auto"
                                    >
                                        <span className="truncate">Edit Profile</span>
                                    </button>
                                    <button
                                        onClick={() => navigate('/admin/trainers')}
                                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-primary/90 transition-colors text-background-dark text-sm font-bold leading-normal tracking-[0.015em] flex-1 @[480px]:flex-auto"
                                    >
                                        <span className="truncate">Back to List</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                            {/* Left Column */}
                            <div className="col-span-1 flex flex-col gap-8">
                                {/* Personal Info Section */}
                                <div className="bg-white/5 rounded-xl p-6 flex flex-col border border-white/5">
                                    <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-4">Personal Information</h2>
                                    <p className="text-white/80 text-base font-normal leading-normal pb-4 whitespace-pre-wrap">{trainer.bio || 'No biography available.'}</p>
                                    <div className="flex flex-col">
                                        <div className="flex flex-col gap-1 border-t border-solid border-white/10 py-4">
                                            <p className="text-white/60 text-sm font-normal leading-normal">Email</p>
                                            <p className="text-white text-sm font-normal leading-normal">{trainer.email}</p>
                                        </div>
                                        <div className="flex flex-col gap-1 border-t border-solid border-white/10 py-4">
                                            <p className="text-white/60 text-sm font-normal leading-normal">Phone</p>
                                            <p className="text-white text-sm font-normal leading-normal">{trainer.phone || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>
                                {/* Specialization Section */}
                                <div className="bg-white/5 rounded-xl p-6 flex flex-col border border-white/5">
                                    <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-4">Specialization & Expertise</h2>
                                    <div className="flex flex-wrap gap-2">
                                        {trainer.specialization ? (
                                            <span className="bg-primary/20 text-primary text-xs font-semibold px-3 py-1 rounded-full">{trainer.specialization}</span>
                                        ) : (
                                            <span className="text-white/60 text-sm">No specialization specified</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            {/* Right Column */}
                            <div className="col-span-1 lg:col-span-2 flex flex-col gap-8">
                                {/* Schedule Section */}
                                <div className="bg-white/5 rounded-xl p-6 flex flex-col border border-white/5">
                                    <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-4">Availability & Schedule</h2>
                                    <div className="text-white/80 whitespace-pre-wrap font-mono text-sm">
                                        {trainer.availability || 'No specific schedule set.'}
                                    </div>

                                    {/* Placeholder Calendar Grid (Visual Only from Design) */}
                                    <div className="mt-6 opacity-50 pointer-events-none">
                                        <div className="flex justify-between items-center text-white mb-4">
                                            <button className="p-2 rounded-full hover:bg-white/10"><span className="material-symbols-outlined">chevron_left</span></button>
                                            <p className="font-semibold text-lg">Current Month</p>
                                            <button className="p-2 rounded-full hover:bg-white/10"><span className="material-symbols-outlined">chevron_right</span></button>
                                        </div>
                                        <div className="grid grid-cols-7 text-center text-xs text-white/60 border-b border-white/10 pb-2">
                                            <div>SUN</div><div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div>
                                        </div>
                                        <div className="grid grid-cols-7 text-center text-sm text-white h-64">
                                            {/* Simplified grid generation */}
                                            {Array.from({ length: 35 }).map((_, i) => (
                                                <div key={i} className="border-r border-b border-white/10 pt-2 relative">
                                                    {i + 1 <= 30 ? i + 1 : ''}
                                                    {i % 7 === 2 && i < 30 && <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-primary"></div>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                {/* Client List Section */}
                                <div className="bg-white/5 rounded-xl p-6 flex flex-col border border-white/5">
                                    <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] pb-4">Client List</h2>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="text-white/60 text-sm border-b border-white/10">
                                                    <th className="py-3 px-4 font-medium">Name</th>
                                                    <th className="py-3 px-4 font-medium">Status</th>
                                                    <th className="py-3 px-4 font-medium">Email</th>
                                                    <th className="py-3 px-4 font-medium"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-white text-sm">
                                                {clients.length > 0 ? (
                                                    clients.map(client => (
                                                        <tr key={client.id || client._id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                            <td className="py-3 px-4 flex items-center gap-3">
                                                                <div className="bg-gradient-to-br from-primary to-primary/50 text-white rounded-full size-8 flex items-center justify-center font-bold text-xs overflow-hidden">
                                                                    {client.avatar ? <img src={client.avatar} className="w-full h-full object-cover" /> : getInitials(client.name)}
                                                                </div>
                                                                {client.name}
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${client.isActive ? 'bg-primary/20 text-primary' : 'bg-red-500/20 text-red-500'}`}>
                                                                    {client.isActive ? 'Active' : 'Inactive'}
                                                                </span>
                                                            </td>
                                                            <td className="py-3 px-4 text-white/70">{client.email}</td>
                                                            <td className="py-3 px-4 text-right">
                                                                <button onClick={() => navigate(`/admin/members/${client.id || client._id}`)} className="text-electric-blue hover:underline">View</button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="4" className="py-4 text-center text-white/40">No clients assigned yet.</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
