import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function MemberEditPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        isActive: true
    });

    useEffect(() => {
        const fetchMember = async () => {
            try {
                setLoading(true);
                const response = await api.getUser(id);
                const member = response.data || response;
                setFormData({
                    name: member.name || '',
                    email: member.email || '',
                    phone: member.phone || '',
                    isActive: member.isActive
                });
            } catch (error) {
                console.error('Failed to fetch member details:', error);
                alert('Failed to load member details');
                navigate('/admin/members');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchMember();
        }
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.updateUser(id, formData);
            alert('Member updated successfully');
            navigate(`/admin/members/${id}`);
        } catch (error) {
            console.error('Failed to update member:', error);
            alert(error.message || 'Failed to update member');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
            </div>
        );
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            <header className="mb-8">
                <h1 className="text-white text-3xl font-bold mb-2">Edit Member</h1>
                <p className="text-gray-400">Update member information and status</p>
            </header>

            <form onSubmit={handleSubmit} className="bg-[#152310] rounded-xl p-6 border border-[#3f6831]">
                <div className="flex flex-col gap-6">
                    {/* Name Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-white text-sm font-medium">Full Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="bg-[#2c4922] text-white rounded-lg px-4 py-3 border border-transparent focus:border-primary focus:outline-none transition-colors"
                            placeholder="Enter full name"
                        />
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-white text-sm font-medium">Email Address</label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="bg-[#2c4922] text-white rounded-lg px-4 py-3 border border-transparent focus:border-primary focus:outline-none transition-colors"
                            placeholder="Enter email address"
                        />
                    </div>

                    {/* Phone Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-white text-sm font-medium">Phone Number</label>
                        <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="bg-[#2c4922] text-white rounded-lg px-4 py-3 border border-transparent focus:border-primary focus:outline-none transition-colors"
                            placeholder="Enter phone number"
                        />
                    </div>

                    {/* Status Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-white text-sm font-medium">Account Status</label>
                        <select
                            value={formData.isActive}
                            onChange={(e) => setFormData({ ...formData, isActive: e.target.value === 'true' })}
                            className="bg-[#2c4922] text-white rounded-lg px-4 py-3 border border-transparent focus:border-primary focus:outline-none transition-colors appearance-none"
                        >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-4 pt-4 border-t border-[#3f6831]">
                        <button
                            type="button"
                            onClick={() => navigate(`/admin/members/${id}`)}
                            className="flex-1 py-3 px-4 rounded-full border border-[#3f6831] text-white font-bold hover:bg-[#2c4922] transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 py-3 px-4 rounded-full bg-primary text-[#152310] font-bold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {submitting ? (
                                <>
                                    <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                                    Saving...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
