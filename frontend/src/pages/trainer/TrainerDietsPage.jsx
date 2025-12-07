import { useState, useEffect } from 'react';
import { useAuth } from '../../context/useAuth';
import api from '../../services/api';

export function TrainerDietsPage() {
    const { user } = useAuth();
    const [dietPlans, setDietPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newPlan, setNewPlan] = useState({
        name: '',
        description: '',
        type: 'Balanced',
        calories: 2000,
        meals: 3,
        macros: { protein: 0, carbs: 0, fats: 0 } // Placeholder
    });

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const res = await api.getDietPlans();
                const plans = res.plans || [];
                setDietPlans(plans.map(p => ({
                    id: p._id,
                    name: p.name,
                    meals: p.meals || 3,
                    calories: p.calories || 2000,
                    type: p.type || 'Balanced',
                    clients: 0 // Placeholder
                })));
            } catch (error) {
                console.error('Failed to fetch diet plans', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPlans();
    }, []);

    const handleCreatePlan = async (e) => {
        e.preventDefault();
        try {
            await api.createDietPlan({
                ...newPlan,
                creator: user.id
            });
            setShowCreateModal(false);
            setNewPlan({ name: '', description: '', type: 'Balanced', calories: 2000, meals: 3, macros: { protein: 0, carbs: 0, fats: 0 } });
            // Refresh list
            const res = await api.getDietPlans();
            const plans = res.plans || [];
            setDietPlans(plans.map(p => ({
                id: p._id,
                name: p.name,
                meals: p.meals || 3,
                calories: p.calories || 2000,
                type: p.type || 'Balanced',
                clients: 0
            })));
        } catch (error) {
            console.error('Failed to create diet plan', error);
            alert('Failed to create diet plan');
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'Low Carb': return 'bg-blue-500/20 text-blue-400';
            case 'High Protein': return 'bg-orange-500/20 text-orange-400';
            case 'Balanced': return 'bg-green-500/20 text-green-400';
            case 'Keto': return 'bg-purple-500/20 text-purple-400';
            case 'Vegetarian': return 'bg-emerald-500/20 text-emerald-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Diet Plans</h1>
                    <p className="text-gray-400 mt-1">Create and manage nutrition plans for your clients</p>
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
                        <h2 className="text-xl font-bold text-white mb-4">Create New Diet Plan</h2>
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
                                    <label className="block text-sm text-gray-400 mb-1">Type</label>
                                    <select
                                        value={newPlan.type}
                                        onChange={(e) => setNewPlan({ ...newPlan, type: e.target.value })}
                                        className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                    >
                                        <option value="Balanced">Balanced</option>
                                        <option value="Low Carb">Low Carb</option>
                                        <option value="High Protein">High Protein</option>
                                        <option value="Keto">Keto</option>
                                        <option value="Vegetarian">Vegetarian</option>
                                        <option value="Vegan">Vegan</option>
                                    </select>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm text-gray-400 mb-1">Calories</label>
                                    <input
                                        type="number"
                                        required
                                        value={newPlan.calories}
                                        onChange={(e) => setNewPlan({ ...newPlan, calories: parseInt(e.target.value) })}
                                        className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Meals per Day</label>
                                <input
                                    type="number"
                                    required
                                    value={newPlan.meals}
                                    onChange={(e) => setNewPlan({ ...newPlan, meals: parseInt(e.target.value) })}
                                    className="w-full bg-[#1f3418] text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-primary"
                                />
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

            {/* Diet Plans Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {dietPlans.map((plan) => (
                    <div key={plan.id} className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831] hover:border-primary/50 transition-all">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-2 sm:p-3 bg-cyan-400/20 rounded-xl">
                                <span className="material-symbols-outlined text-cyan-400 text-2xl sm:text-3xl">restaurant_menu</span>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(plan.type)}`}>
                                {plan.type}
                            </span>
                        </div>
                        <h3 className="text-white font-bold text-lg mb-2">{plan.name}</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="text-xs text-gray-400 bg-[#2c4922] px-2 py-1 rounded-full">{plan.meals} meals/day</span>
                            <span className="text-xs text-gray-400 bg-[#2c4922] px-2 py-1 rounded-full">{plan.calories} cal</span>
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
                {dietPlans.length === 0 && !loading && (
                    <div className="text-center py-10 text-gray-400">
                        No diet plans found. Create one to get started!
                    </div>
                )}
            </div>
        </div>
    );
}
