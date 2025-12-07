import { useState, useEffect } from 'react';
import { useAuth } from '../../context/useAuth';
import api from '../../services/api';

export function TrainerWorkoutsPage() {
    const { user } = useAuth();
    const [workoutPlans, setWorkoutPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newPlan, setNewPlan] = useState({
        name: '',
        description: '',
        difficulty: 'Medium',
        duration: 60, // minutes
        exercises: [] // Placeholder for now, or simple count
    });

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const res = await api.getWorkoutPlans(); // Assuming this returns all plans or filtered by trainer if backend supports
                const plans = res.plans || [];
                setWorkoutPlans(plans.map(p => ({
                    id: p._id,
                    name: p.name,
                    exercises: p.exercises ? p.exercises.length : 0,
                    duration: p.duration ? `${p.duration} min` : 'N/A',
                    difficulty: p.difficulty,
                    clients: 0 // Placeholder as API might not return subscriber count yet
                })));
            } catch (error) {
                console.error('Failed to fetch workout plans', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPlans();
    }, []);

    const handleCreatePlan = async (e) => {
        e.preventDefault();
        try {
            await api.createWorkoutPlan({
                ...newPlan,
                creator: user.id
            });
            setShowCreateModal(false);
            setNewPlan({ name: '', description: '', difficulty: 'Medium', duration: 60, exercises: [] });
            // Refresh list
            const res = await api.getWorkoutPlans();
            const plans = res.plans || [];
            setWorkoutPlans(plans.map(p => ({
                id: p._id,
                name: p.name,
                exercises: p.exercises ? p.exercises.length : 0,
                duration: p.duration ? `${p.duration} min` : 'N/A',
                difficulty: p.difficulty,
                clients: 0
            })));
        } catch (error) {
            console.error('Failed to create plan', error);
            alert('Failed to create plan');
        }
    };


    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return 'bg-green-500/20 text-green-400';
            case 'Medium': return 'bg-yellow-500/20 text-yellow-400';
            case 'Hard': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Workout Plans</h1>
                    <p className="text-gray-400 mt-1">Create and manage workout plans for your clients</p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="flex items-center gap-2 px-4 sm:px-6 h-10 sm:h-12 bg-primary text-background-dark rounded-full font-bold text-sm hover:opacity-90 transition-opacity">
                    <span className="material-symbols-outlined">add</span>
                    <span>Create Plan</span>
                </button>
            </header>

            {/* Create Plan Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-[#152310] rounded-xl border border-[#3f6831] p-6 w-full max-w-md">
                        <h2 className="text-xl font-bold text-white mb-4">Create New Plan</h2>
                        <form onSubmit={handleCreatePlan} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Plan Name</label>
                                <input
                                    type="text"
                                    required
                                    value={newPlan.name}
                                    onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                                    className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Description</label>
                                <textarea
                                    value={newPlan.description}
                                    onChange={(e) => setNewPlan({ ...newPlan, description: e.target.value })}
                                    className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary h-24"
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm text-gray-400 mb-1">Difficulty</label>
                                    <select
                                        value={newPlan.difficulty}
                                        onChange={(e) => setNewPlan({ ...newPlan, difficulty: e.target.value })}
                                        className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                    >
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Hard">Hard</option>
                                    </select>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm text-gray-400 mb-1">Duration (min)</label>
                                    <input
                                        type="number"
                                        required
                                        value={newPlan.duration}
                                        onChange={(e) => setNewPlan({ ...newPlan, duration: parseInt(e.target.value) })}
                                        className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-4 py-2 rounded-lg text-gray-400 hover:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-primary text-background-dark rounded-lg font-bold hover:opacity-90"
                                >
                                    Create Plan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Workout Plans Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {workoutPlans.map((plan) => (
                    <div key={plan.id} className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831] hover:border-primary/50 transition-all group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-2 sm:p-3 bg-primary/20 rounded-xl">
                                <span className="material-symbols-outlined text-primary text-2xl sm:text-3xl">fitness_center</span>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(plan.difficulty)}`}>
                                {plan.difficulty}
                            </span>
                        </div>
                        <h3 className="text-white font-bold text-lg mb-2">{plan.name}</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="text-xs text-gray-400 bg-[#2c4922] px-2 py-1 rounded-full">{plan.exercises} exercises</span>
                            <span className="text-xs text-gray-400 bg-[#2c4922] px-2 py-1 rounded-full">{plan.duration}</span>
                            <span className="text-xs text-gray-400 bg-[#2c4922] px-2 py-1 rounded-full">{plan.clients} clients</span>
                        </div>
                        <div className="flex gap-2">
                            <button className="flex-1 py-2 bg-[#2c4922] text-white rounded-lg text-sm font-medium hover:bg-primary/20 transition-colors">
                                <span className="material-symbols-outlined text-sm mr-1">visibility</span>
                                View
                            </button>
                            <button className="flex-1 py-2 bg-primary text-background-dark rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
                                <span className="material-symbols-outlined text-sm mr-1">edit</span>
                                Edit
                            </button>
                        </div>
                    </div>
                ))}
                {workoutPlans.length === 0 && !loading && (
                    <div className="text-center py-10 text-gray-400">
                        No workout plans found. Create one to get started!
                    </div>
                )}
            </div>
        </div>
    );
}
