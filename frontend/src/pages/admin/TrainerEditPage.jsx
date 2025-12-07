import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

export function TrainerEditPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        specialization: 'Yoga & Pilates',
        availability: '',
        isActive: true,
        bio: '' // Added bio if available
    });

    useEffect(() => {
        const fetchTrainer = async () => {
            try {
                setLoading(true);
                const response = await api.getUser(id);
                const trainer = response.data || response;

                // Populate form with fetched data
                setFormData({
                    name: trainer.name || '',
                    email: trainer.email || '',
                    phone: trainer.phone || '',
                    specialization: trainer.specialization || 'Yoga & Pilates',
                    availability: trainer.availability || '',
                    isActive: trainer.isActive ?? true,
                    bio: trainer.bio || ''
                });
            } catch (error) {
                console.error('Failed to fetch trainer:', error);
                alert('Failed to load trainer details.');
                navigate('/admin/trainers');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchTrainer();
        }
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await api.updateUser(id, {
                ...formData,
                role: 'trainer' // Ensure role remains trainer
            });
            navigate(`/admin/trainers/${id}`);
        } catch (error) {
            console.error('Failed to update trainer:', error);
            alert(error.message || 'Failed to update trainer');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[500px]">
                <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            <header className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => navigate('/admin/trainers')}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                >
                    <span className="material-symbols-outlined text-xl">arrow_back</span>
                </button>
                <div>
                    <h1 className="text-white text-3xl font-black tracking-tight">Edit Trainer</h1>
                    <p className="text-white/60 text-sm">Update trainer profile and settings.</p>
                </div>
            </header>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Personal Info */}
                <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831] flex flex-col gap-4">
                    <h2 className="text-white text-lg font-bold">Personal Information</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Full Name</span>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Email Address</span>
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </label>

                        <label className="flex flex-col gap-1.5">
                            <span className="text-white/80 text-sm font-medium">Phone Number</span>
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Optional"
                                className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors"
                            />
                        </label>
                    </div>
                </div>

                {/* Professional Info */}
                <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831] flex flex-col gap-4">
                    <h2 className="text-white text-lg font-bold">Professional Details</h2>

                    <label className="flex flex-col gap-1.5">
                        <span className="text-white/80 text-sm font-medium">Specialization</span>
                        <div className="relative">
                            <select
                                name="specialization"
                                value={formData.specialization}
                                onChange={handleChange}
                                className="w-full appearance-none bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors"
                            >
                                <option value="Yoga & Pilates">Yoga & Pilates</option>
                                <option value="Weightlifting">Weightlifting</option>
                                <option value="HIIT & Cardio">HIIT & Cardio</option>
                                <option value="CrossFit">CrossFit</option>
                                <option value="Nutrition">Nutrition</option>
                                <option value="Rehabilitation">Rehabilitation</option>
                            </select>
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 material-symbols-outlined">arrow_drop_down</span>
                        </div>
                    </label>

                    <label className="flex flex-col gap-1.5">
                        <span className="text-white/80 text-sm font-medium">Bio / Description</span>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows="3"
                            placeholder="Brief professional biography..."
                            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                        />
                    </label>

                    <label className="flex flex-col gap-1.5">
                        <span className="text-white/80 text-sm font-medium">Availability / Schedule</span>
                        <textarea
                            name="availability"
                            value={formData.availability}
                            onChange={handleChange}
                            rows="4"
                            placeholder="e.g. Mon-Fri: 9AM - 5PM"
                            className="bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                        />
                        <p className="text-white/40 text-xs">This text will be displayed on the trainer's profile page.</p>
                    </label>
                </div>

                {/* Account Settings */}
                <div className="bg-[#152310] rounded-xl p-6 border border-[#3f6831] flex flex-col gap-4">
                    <h2 className="text-white text-lg font-bold">Account Settings</h2>

                    <div className="flex items-center justify-between p-4 bg-black/20 rounded-lg border border-white/5">
                        <div className="flex flex-col">
                            <span className="text-white font-medium">Account Status</span>
                            <span className="text-white/60 text-sm">Inactive trainers cannot access the dashboard</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                name="isActive"
                                checked={formData.isActive}
                                onChange={handleChange}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/trainers')}
                        className="px-6 py-2.5 rounded-full text-white/80 font-medium hover:bg-white/10 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="px-8 py-2.5 rounded-full bg-primary text-background-dark font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {submitting && <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>}
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}
