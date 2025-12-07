import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

export function MemberProfilePage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [member, setMember] = useState(null);
    const [loading, setLoading] = useState(true);
    const [note, setNote] = useState('');
    const [subscriptions, setSubscriptions] = useState([]);
    const [attendance, setAttendance] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [userRes, subsRes, attendanceRes] = await Promise.all([
                    api.getUser(id),
                    api.getSubscriptionHistory(id).catch(err => []), // Fail gracefully
                    api.getAttendanceHistory(id).catch(err => [])    // Fail gracefully
                ]);

                setMember(userRes.data || userRes);
                setSubscriptions(Array.isArray(subsRes) ? subsRes : (subsRes.data || []));
                setAttendance(Array.isArray(attendanceRes) ? attendanceRes : (attendanceRes.data || []));

                // If user has notes, set it (not yet in model but preparing)
                if ((userRes.data || userRes).notes) {
                    setNote((userRes.data || userRes).notes);
                }
            } catch (error) {
                console.error('Failed to fetch member details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchData();
        }
    }, [id]);

    const handleSaveNote = async () => {
        try {
            await api.updateUser(id, { notes: note });
            alert('Note saved successfully');
        } catch (error) {
            console.error('Failed to save note:', error);
            alert('Failed to save note');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
            </div>
        );
    }

    if (!member) {
        return (
            <div className="text-center text-white mt-10">
                <p>Member not found.</p>
            </div>
        );
    }

    const currentSubscription = subscriptions.length > 0 ? subscriptions[0] : null;

    return (
        <div className="w-full max-w-6xl mx-auto">
            {/* ProfileHeader */}
            <header className="p-4 bg-[#152310] rounded-lg mb-8">
                <div className="flex w-full flex-col gap-4 md:flex-row md:justify-between md:items-center">
                    <div className="flex gap-4 items-center">
                        <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 bg-gray-700 flex items-center justify-center text-3xl font-bold text-white uppercase"
                            style={member.avatar ? { backgroundImage: `url("${member.avatar}")` } : {}}
                        >
                            {!member.avatar && member.name.charAt(0)}
                        </div>
                        <div className="flex flex-col justify-center">
                            <p className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">{member.name}</p>
                            <p className="text-[#9fcb90] text-base font-normal leading-normal">ID: {member._id}</p>
                            <div className="mt-1">
                                <span className={`inline-block px-3 py-1 text-xs font-bold leading-none text-[#152310] rounded-full ${member.isActive ? 'bg-primary' : 'bg-red-500'}`}>
                                    {member.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full max-w-[480px] gap-3 md:w-auto">
                        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-[#2c4922] text-white text-sm font-bold leading-normal tracking-[0.015em] flex-1 md:flex-auto hover:bg-[#3f6831] transition-colors">
                            <span className="truncate">Freeze Membership</span>
                        </button>
                        <button
                            onClick={() => navigate(`/admin/members/${member._id}/edit`)}
                            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-[#152310] text-sm font-bold leading-normal tracking-[0.015em] flex-1 md:flex-auto hover:opacity-80 transition-opacity"
                        >
                            <span className="truncate">Edit Profile</span>
                        </button>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-2 flex flex-col gap-8">
                    {/* Personal & Membership Details Card */}
                    <div className="bg-[#152310] rounded-lg p-6">
                        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3">Personal Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                            <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                <p className="text-[#9fcb90] text-sm font-normal leading-normal">Contact</p>
                                <p className="text-white text-sm font-normal leading-normal">{member.email}</p>
                            </div>
                            <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                <p className="text-[#9fcb90] text-sm font-normal leading-normal">Phone</p>
                                <p className="text-white text-sm font-normal leading-normal">{member.phone || 'N/A'}</p>
                            </div>
                            <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                <p className="text-[#9fcb90] text-sm font-normal leading-normal">Joined Date</p>
                                <p className="text-white text-sm font-normal leading-normal">{new Date(member.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                <p className="text-[#9fcb90] text-sm font-normal leading-normal">Role</p>
                                <p className="text-white text-sm font-normal leading-normal capitalize">{member.role}</p>
                            </div>
                        </div>

                        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">Membership Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                            <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                <p className="text-[#9fcb90] text-sm font-normal leading-normal">Current Plan</p>
                                <p className="text-white text-sm font-normal leading-normal">
                                    {currentSubscription ? currentSubscription.planName || 'Standard Membership' : 'No Active Plan'}
                                </p>
                            </div>
                            <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                <p className="text-[#9fcb90] text-sm font-normal leading-normal">Status</p>
                                <p className={`text-sm font-bold leading-normal ${member.isActive ? 'text-primary' : 'text-red-500'}`}>
                                    {member.isActive ? 'Active' : 'Inactive'}
                                </p>
                            </div>
                            {currentSubscription && (
                                <>
                                    <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                        <p className="text-[#9fcb90] text-sm font-normal leading-normal">Start Date</p>
                                        <p className="text-white text-sm font-normal leading-normal">
                                            {new Date(currentSubscription.startDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-1 border-t border-solid border-t-[#3f6831] py-4">
                                        <p className="text-[#9fcb90] text-sm font-normal leading-normal">End Date</p>
                                        <p className="text-white text-sm font-normal leading-normal">
                                            {new Date(currentSubscription.endDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Workout History Card */}
                    <div className="bg-[#152310] rounded-lg p-6">
                        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3">Workout History</h2>
                        <div className="overflow-x-auto">
                            {attendance.length > 0 ? (
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-solid border-[#3f6831]">
                                            <th className="p-3 text-sm font-medium text-[#9fcb90]">Activity/Method</th>
                                            <th className="p-3 text-sm font-medium text-[#9fcb90]">Date</th>
                                            <th className="p-3 text-sm font-medium text-[#9fcb90]">Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {attendance.map((record, index) => (
                                            <tr key={index} className={`${index < attendance.length - 1 ? 'border-b border-solid border-[#3f6831]' : ''} hover:bg-[#2c4922]/50 transition-colors`}>
                                                <td className="p-3 text-sm text-white capitalize">{record.method}</td>
                                                <td className="p-3 text-sm text-white">{new Date(record.date).toLocaleDateString()}</td>
                                                <td className="p-3 text-sm text-white">{new Date(record.date).toLocaleTimeString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="text-center py-8 text-gray-400">
                                    <p>No workout history found.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-8">
                    {/* Admin Notes Card */}
                    <div className="bg-[#152310] rounded-lg p-6">
                        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3">Admin Notes</h2>
                        <textarea
                            className="w-full h-32 p-3 bg-[#2c4922] text-white placeholder-[#9fcb90] rounded-md border border-transparent focus:border-primary focus:ring-0 transition-colors"
                            placeholder="Add a private note for this member..."
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        />
                        <button className="w-full mt-3 flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-[#152310] text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-80 transition-opacity">
                            <span className="truncate">Save Note</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
