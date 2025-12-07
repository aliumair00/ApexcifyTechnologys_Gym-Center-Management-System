import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function TrainerCreatePage() {
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        specialization: '',
        availability: '',
        isActive: true,
        // Default password for trainers created by admin
        password: 'password123'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.createUser({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                role: 'trainer',
                isActive: formData.isActive,
                specialization: formData.specialization,
                availability: formData.availability,
                password: formData.password
            });
            alert('Trainer added successfully');
            navigate('/admin/trainers');
        } catch (error) {
            console.error('Failed to create trainer:', error);
            alert(error.message || 'Failed to create trainer');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full">
            <header className="flex flex-col gap-2 mb-8">
                <h1 className="text-white text-4xl font-black tracking-tight">Add New Trainer</h1>
                <p className="text-white/60 text-base font-normal">Enter the details below to add a new trainer to the system.</p>
            </header>

            <div className="bg-[#152310] rounded-lg p-8">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-sm font-medium text-white/80 mb-2 block" htmlFor="full-name">Full Name</label>
                            <input
                                id="full-name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full h-12 px-4 rounded-full bg-[#1F2E1A] text-white border-none focus:ring-2 focus:ring-primary/50 placeholder:text-white/40 outline-none"
                                placeholder="e.g., Jane Doe"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-white/80 mb-2 block" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full h-12 px-4 rounded-full bg-[#1F2E1A] text-white border-none focus:ring-2 focus:ring-primary/50 placeholder:text-white/40 outline-none"
                                placeholder="e.g., jane.doe@fitpulse.com"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-white/80 mb-2 block" htmlFor="phone">Phone Number</label>
                            <input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full h-12 px-4 rounded-full bg-[#1F2E1A] text-white border-none focus:ring-2 focus:ring-primary/50 placeholder:text-white/40 outline-none"
                                placeholder="(123) 456-7890"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-white/80 mb-2 block" htmlFor="specialization">Specialization</label>
                            <select
                                id="specialization"
                                value={formData.specialization}
                                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                                className="w-full h-12 px-4 rounded-full bg-[#1F2E1A] text-white border-none focus:ring-2 focus:ring-primary/50 cursor-pointer outline-none appearance-none"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                                    backgroundPosition: `right 1rem center`,
                                    backgroundRepeat: `no-repeat`,
                                    backgroundSize: `1.5em 1.5em`,
                                    paddingRight: `2.5rem`
                                }}
                            >
                                <option value="">Select Specialization</option>
                                <option value="Yoga & Pilates">Yoga & Pilates</option>
                                <option value="Weightlifting">Weightlifting</option>
                                <option value="HIIT & Cardio">HIIT & Cardio</option>
                                <option value="CrossFit">CrossFit</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-white/80 mb-2 block" htmlFor="availability">Availability / Schedule</label>
                        <textarea
                            id="availability"
                            value={formData.availability}
                            onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-[#1F2E1A] text-white border-none focus:ring-2 focus:ring-primary/50 placeholder:text-white/40 min-h-[100px] outline-none"
                            placeholder="e.g., Mon-Fri, 9am - 5pm"
                        ></textarea>
                    </div>

                    <div className="flex items-center justify-between bg-[#1F2E1A] p-4 rounded-full">
                        <div>
                            <label className="text-sm font-medium text-white" htmlFor="status">Status</label>
                            <p className="text-xs text-white/60">Set trainer profile to active or inactive.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`text-sm ${!formData.isActive ? 'font-semibold text-white' : 'text-white/60'}`}>Inactive</span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={formData.isActive}
                                onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${formData.isActive ? 'bg-primary' : 'bg-[#3f513a]'
                                    }`}
                            >
                                <span className="sr-only">Use setting</span>
                                <span
                                    aria-hidden="true"
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${formData.isActive ? 'translate-x-5' : 'translate-x-0'
                                        }`}
                                />
                            </button>
                            <span className={`text-sm ${formData.isActive ? 'font-semibold text-primary' : 'text-white/60'}`}>Active</span>
                        </div>
                    </div>

                    <div className="flex justify-end gap-4 mt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/admin/trainers')}
                            className="flex items-center justify-center min-w-[84px] cursor-pointer rounded-full h-12 px-6 bg-transparent text-white/80 text-sm font-bold tracking-wide hover:bg-white/10 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center justify-center gap-2 min-w-[84px] cursor-pointer rounded-full h-12 px-6 bg-primary text-background-dark text-sm font-bold tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {submitting ? (
                                <>
                                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                    <span>Adding...</span>
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">add</span>
                                    <span>Add Trainer</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
