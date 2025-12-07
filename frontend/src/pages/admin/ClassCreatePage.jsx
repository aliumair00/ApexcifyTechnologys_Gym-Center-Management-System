import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function ClassCreatePage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [trainers, setTrainers] = useState([]);

    const [formData, setFormData] = useState({
        name: '',
        instructor: '',
        dayOfWeek: 'Monday',
        startTime: '',
        endTime: '',
        capacity: 20,
        category: 'other',
        location: 'Main Studio',
        isActive: true
    });

    useEffect(() => {
        // Fetch trainers for the dropdown
        const fetchTrainers = async () => {
            try {
                const response = await api.getTrainers({ isActive: true });
                setTrainers(response.data?.trainers || response.trainers || []);
            } catch (error) {
                console.error('Failed to fetch trainers:', error);
            }
        };
        fetchTrainers();
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Transform data for backend expected structure
            const payload = {
                name: formData.name,
                instructor: formData.instructor,
                schedule: {
                    dayOfWeek: formData.dayOfWeek,
                    startTime: formData.startTime,
                    endTime: formData.endTime
                },
                capacity: parseInt(formData.capacity),
                category: formData.category,
                location: formData.location,
                isActive: formData.isActive
            };

            await api.createClass(payload);
            navigate('/admin/classes');
        } catch (error) {
            console.error('Failed to create class:', error);
            alert(error.message || 'Failed to create class');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <header className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => navigate('/admin/classes')}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                >
                    <span className="material-symbols-outlined text-xl">arrow_back</span>
                </button>
                <div>
                    <h1 className="text-white text-3xl font-black tracking-tight">Add New Class</h1>
                    <p className="text-white/60 text-sm">Create a new class schedule.</p>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Class Details */}
                <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831] flex flex-col gap-4">
                    <h2 className="text-white text-lg font-bold">Class Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5 col-span-2">
                            <span className="text-white/80 text-sm font-medium">Class Name</span>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="e.g. HIIT Morning Blast"
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Instructor</span>
                            <div className="relative">
                                <select
                                    name="instructor"
                                    value={formData.instructor}
                                    onChange={handleChange}
                                    required
                                    className="w-full appearance-none bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium cursor-pointer"
                                >
                                    <option value="" className="bg-[#1a2e15] text-white">Select Trainer</option>
                                    {trainers.map(t => (
                                        <option key={t._id || t.id} value={t._id || t.id} className="bg-[#1a2e15] text-white">{t.name}</option>
                                    ))}
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 material-symbols-outlined">arrow_drop_down</span>
                            </div>
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Category</span>
                            <div className="relative">
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full appearance-none bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium cursor-pointer"
                                >
                                    <option value="other" className="bg-[#1a2e15] text-white">Other</option>
                                    <option value="yoga" className="bg-[#1a2e15] text-white">Yoga</option>
                                    <option value="cardio" className="bg-[#1a2e15] text-white">Cardio</option>
                                    <option value="strength" className="bg-[#1a2e15] text-white">Strength</option>
                                    <option value="hiit" className="bg-[#1a2e15] text-white">HIIT</option>
                                    <option value="spinning" className="bg-[#1a2e15] text-white">Spinning</option>
                                    <option value="pilates" className="bg-[#1a2e15] text-white">Pilates</option>
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 material-symbols-outlined">arrow_drop_down</span>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Schedule */}
                <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831] flex flex-col gap-4">
                    <h2 className="text-white text-lg font-bold">Schedule & Capacity</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Day of Week</span>
                            <div className="relative">
                                <select
                                    name="dayOfWeek"
                                    value={formData.dayOfWeek}
                                    onChange={handleChange}
                                    className="w-full appearance-none bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium cursor-pointer"
                                >
                                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                                        <option key={day} value={day} className="bg-[#1a2e15] text-white">{day}</option>
                                    ))}
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 material-symbols-outlined">arrow_drop_down</span>
                            </div>
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Location</span>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Main Studio"
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Start Time</span>
                            <input
                                name="startTime"
                                type="time"
                                value={formData.startTime}
                                onChange={handleChange}
                                required
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">End Time</span>
                            <input
                                name="endTime"
                                type="time"
                                value={formData.endTime}
                                onChange={handleChange}
                                required
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Capacity</span>
                            <input
                                name="capacity"
                                type="number"
                                min="1"
                                value={formData.capacity}
                                onChange={handleChange}
                                required
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-medium"
                            />
                        </label>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/classes')}
                        className="px-6 py-2.5 rounded-full text-white/80 font-medium hover:bg-white/10 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-8 py-2.5 rounded-full bg-primary text-background-dark font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loading && <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>}
                        Create Class
                    </button>
                </div>
            </form>
        </div>
    );
}
