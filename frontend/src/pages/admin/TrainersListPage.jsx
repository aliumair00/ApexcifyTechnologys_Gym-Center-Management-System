import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function TrainersListPage() {
    const navigate = useNavigate();
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState({
        specialization: '',
        isActive: ''
    });

    const [showSpecFilter, setShowSpecFilter] = useState(false);
    const [showStatusFilter, setShowStatusFilter] = useState(false);

    const specializations = ['Yoga & Pilates', 'Weightlifting', 'HIIT & Cardio', 'CrossFit', 'Nutrition', 'Rehabilitation'];

    const fetchTrainers = async () => {
        try {
            setLoading(true);
            const params = { search };
            if (filters.specialization) params.specialization = filters.specialization;
            if (filters.isActive !== '') params.isActive = filters.isActive;

            const response = await api.getTrainers(params);
            setTrainers(response.data?.trainers || response.trainers || []);
        } catch (error) {
            console.error('Failed to fetch trainers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Debounce search
        const timeoutId = setTimeout(() => {
            fetchTrainers();
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [search, filters]);

    const handleToggleStatus = async (trainer) => {
        try {
            await api.updateUser(trainer._id || trainer.id, {
                isActive: !trainer.isActive,
                role: 'trainer' // Maintain role
            });
            // Update local state directly for immediate feedback
            setTrainers(prev => prev.map(t =>
                (t._id === trainer._id || t.id === trainer.id)
                    ? { ...t, isActive: !t.isActive }
                    : t
            ));
        } catch (error) {
            console.error('Failed to update status:', error);
            alert('Failed to update status');
        }
    };

    // Get initials for avatar fallback
    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';
    };

    return (
        <div className="w-full">
            {/* PageHeading - Responsive */}
            <header className="flex flex-col sm:flex-row sm:flex-wrap justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-8">
                <div className="flex flex-col gap-1">
                    <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">Trainer Management</h1>
                    <p className="text-white/60 text-sm sm:text-base font-normal hidden sm:block">Manage trainers, view schedules, and add new staff.</p>
                </div>
                <button
                    onClick={() => navigate('/admin/trainers/new')}
                    className="flex items-center justify-center gap-2 rounded-full h-9 sm:h-12 px-4 sm:px-6 bg-primary text-background-dark text-xs sm:text-sm font-bold tracking-wide hover:opacity-90 transition-opacity"
                >
                    <span className="material-symbols-outlined text-lg sm:text-xl">add</span>
                    <span className="truncate">Add Trainer</span>
                </button>
            </header>

            {/* Toolbar and Filters - Responsive */}
            <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6">
                {/* SearchBar */}
                <div className="flex-1">
                    <label className="flex flex-col h-10 sm:h-12 w-full">
                        <div className="flex w-full flex-1 items-stretch rounded-full h-full">
                            <div className="text-white/60 flex bg-[#152310] items-center justify-center pl-3 sm:pl-4 rounded-l-full border-r-0">
                                <span className="material-symbols-outlined text-xl">search</span>
                            </div>
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border-none bg-[#152310] h-full placeholder:text-white/60 px-3 sm:px-4 rounded-l-none border-l-0 pl-2 text-sm sm:text-base font-normal"
                                placeholder="Search trainers..."
                            />
                        </div>
                    </label>
                </div>
                {/* Chips */}
                <div className="flex gap-2 sm:gap-3 flex-wrap relative">
                    {/* Specialization Filter */}
                    <div className="relative">
                        <button
                            onClick={() => setShowSpecFilter(!showSpecFilter)}
                            className={`flex h-9 sm:h-10 shrink-0 items-center justify-center gap-x-1 sm:gap-x-2 rounded-full bg-[#152310] hover:bg-primary/20 pl-3 sm:pl-4 pr-2 sm:pr-3 transition-colors ${filters.specialization ? 'ring-1 ring-primary text-primary' : ''}`}
                        >
                            <p className="text-white text-xs sm:text-sm font-medium">
                                {filters.specialization || 'Specialization'}
                            </p>
                            <span className="material-symbols-outlined text-white/60 text-lg">arrow_drop_down</span>
                        </button>
                        {showSpecFilter && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-[#1a2e15] border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden">
                                <button
                                    onClick={() => { setFilters(f => ({ ...f, specialization: '' })); setShowSpecFilter(false); }}
                                    className="w-full text-left px-4 py-2 text-white/80 hover:bg-primary/20 text-sm"
                                >
                                    All Specializations
                                </button>
                                {specializations.map(spec => (
                                    <button
                                        key={spec}
                                        onClick={() => { setFilters(f => ({ ...f, specialization: spec })); setShowSpecFilter(false); }}
                                        className="w-full text-left px-4 py-2 text-white/80 hover:bg-primary/20 text-sm"
                                    >
                                        {spec}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <button
                            onClick={() => setShowStatusFilter(!showStatusFilter)}
                            className={`flex h-9 sm:h-10 shrink-0 items-center justify-center gap-x-1 sm:gap-x-2 rounded-full bg-[#152310] hover:bg-primary/20 pl-3 sm:pl-4 pr-2 sm:pr-3 transition-colors ${filters.isActive !== '' ? 'ring-1 ring-primary text-primary' : ''}`}
                        >
                            <p className="text-white text-xs sm:text-sm font-medium">
                                {filters.isActive === '' ? 'Status' : (filters.isActive === 'true' ? 'Active' : 'Inactive')}
                            </p>
                            <span className="material-symbols-outlined text-white/60 text-lg">arrow_drop_down</span>
                        </button>
                        {showStatusFilter && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-[#1a2e15] border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden">
                                <button
                                    onClick={() => { setFilters(f => ({ ...f, isActive: '' })); setShowStatusFilter(false); }}
                                    className="w-full text-left px-4 py-2 text-white/80 hover:bg-primary/20 text-sm"
                                >
                                    All Statuses
                                </button>
                                <button
                                    onClick={() => { setFilters(f => ({ ...f, isActive: 'true' })); setShowStatusFilter(false); }}
                                    className="w-full text-left px-4 py-2 text-white/80 hover:bg-primary/20 text-sm"
                                >
                                    Active
                                </button>
                                <button
                                    onClick={() => { setFilters(f => ({ ...f, isActive: 'false' })); setShowStatusFilter(false); }}
                                    className="w-full text-left px-4 py-2 text-white/80 hover:bg-primary/20 text-sm"
                                >
                                    Inactive
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
                </div>
            ) : (
                <>
                    {/* Mobile Card View */}
                    <div className="block md:hidden">
                        <div className="flex flex-col gap-3">
                            {trainers.map((trainer) => (
                                <div key={trainer.id || trainer._id} className="bg-[#152310] rounded-xl p-4 border border-[#3f6831]">
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-white font-bold text-sm overflow-hidden shrink-0">
                                            {trainer.avatar ? (
                                                <img
                                                    className="w-full h-full object-cover"
                                                    alt={trainer.name}
                                                    src={trainer.avatar}
                                                    onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.textContent = getInitials(trainer.name); }}
                                                />
                                            ) : (
                                                getInitials(trainer.name)
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-white text-base">{trainer.name}</p>
                                            <p className="text-white/70 text-sm">{trainer.specialization || 'General Trainer'}</p>
                                        </div>
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${trainer.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {trainer.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-white/60 text-xs truncate flex-1 mr-2">{trainer.email}</p>
                                        <div className="flex gap-1">
                                            <button
                                                onClick={() => navigate(`/admin/trainers/${trainer._id || trainer.id}`)}
                                                className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                                            >
                                                <span className="material-symbols-outlined text-lg">visibility</span>
                                            </button>
                                            <button
                                                onClick={() => navigate(`/admin/trainers/${trainer._id || trainer.id}/edit`)}
                                                className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                                            >
                                                <span className="material-symbols-outlined text-lg">edit</span>
                                            </button>
                                            <button
                                                onClick={() => handleToggleStatus(trainer)}
                                                className={`p-1.5 rounded-full transition-colors ${trainer.isActive ? 'hover:bg-red-500/20 text-red-400/70 hover:text-red-400' : 'hover:bg-green-500/20 text-green-400/70 hover:text-green-400'}`}
                                            >
                                                <span className="material-symbols-outlined text-lg">
                                                    {trainer.isActive ? 'toggle_off' : 'toggle_on'}
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {trainers.length === 0 && (
                                <div className="text-center text-white/60 py-8">No trainers found.</div>
                            )}
                        </div>
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden md:block bg-[#152310] rounded-lg overflow-hidden border border-[#3f6831]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[600px]">
                                <thead className="border-b border-white/10">
                                    <tr>
                                        <th className="p-4 text-sm font-semibold text-white/60">Trainer</th>
                                        <th className="p-4 text-sm font-semibold text-white/60">Specialization</th>
                                        <th className="p-4 text-sm font-semibold text-white/60">Status</th>
                                        <th className="p-4 text-sm font-semibold text-white/60 hidden lg:table-cell">Contact</th>
                                        <th className="p-4 text-sm font-semibold text-white/60">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {trainers.map((trainer, index) => (
                                        <tr key={trainer.id || trainer._id} className={`${index < trainers.length - 1 ? 'border-b border-white/10' : ''} hover:bg-primary/10 transition-colors`}>
                                            <td className="p-4 flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-white font-bold text-sm overflow-hidden">
                                                    {trainer.avatar ? (
                                                        <img
                                                            className="w-full h-full object-cover"
                                                            alt={trainer.name}
                                                            src={trainer.avatar}
                                                            onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.textContent = getInitials(trainer.name); }}
                                                        />
                                                    ) : (
                                                        getInitials(trainer.name)
                                                    )}
                                                </div>
                                                <span className="font-medium text-white">{trainer.name}</span>
                                            </td>
                                            <td className="p-4 text-white/90">{trainer.specialization || 'General Trainer'}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${trainer.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                    {trainer.isActive ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-white/90 hidden lg:table-cell">{trainer.email}</td>
                                            <td className="p-4">
                                                <div className="flex gap-1">
                                                    <button
                                                        onClick={() => navigate(`/admin/trainers/${trainer._id || trainer.id}`)}
                                                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                                                    >
                                                        <span className="material-symbols-outlined text-xl">visibility</span>
                                                    </button>
                                                    <button
                                                        onClick={() => navigate(`/admin/trainers/${trainer._id || trainer.id}/edit`)}
                                                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/70 hover:text-white"
                                                    >
                                                        <span className="material-symbols-outlined text-xl">edit</span>
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleStatus(trainer)}
                                                        className={`p-2 rounded-full transition-colors ${trainer.isActive ? 'hover:bg-red-500/20 text-red-400/70 hover:text-red-400' : 'hover:bg-green-500/20 text-green-400/70 hover:text-green-400'}`}
                                                    >
                                                        <span className="material-symbols-outlined text-xl">
                                                            {trainer.isActive ? 'toggle_off' : 'toggle_on'}
                                                        </span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {trainers.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="p-8 text-center text-white/60">No trainers found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
