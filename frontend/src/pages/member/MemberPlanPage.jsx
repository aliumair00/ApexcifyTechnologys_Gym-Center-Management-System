import { useState, useEffect } from 'react';
import { useAuth } from '../../context/useAuth';

export function MemberPlanPage() {
    const { user } = useAuth();

    const [myPlan, setMyPlan] = useState({ name: '', status: '', startDate: '', endDate: '', daysRemaining: 0, price: '', features: [] });
    const [workoutPlan, setWorkoutPlan] = useState({ name: '', trainer: '', duration: '', progress: 0, nextWorkout: '', workouts: [] });

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                // Assuming user.id is available from auth context
                const res = await fetch(`/api/plan/member/${user?.id}`);
                if (res.ok) {
                    const data = await res.json();
                    // Expected shape: { plan: {...}, workoutPlan: {...} }
                    if (data.plan) setMyPlan({
                        name: data.plan.name || '',
                        status: data.plan.status || '',
                        startDate: data.plan.startDate || '',
                        endDate: data.plan.endDate || '',
                        daysRemaining: data.plan.daysRemaining || 0,
                        price: data.plan.price || '',
                        features: data.plan.features || []
                    });
                    if (data.workoutPlan) setWorkoutPlan({
                        name: data.workoutPlan.name || '',
                        trainer: data.workoutPlan.trainer || '',
                        duration: data.workoutPlan.duration || '',
                        progress: data.workoutPlan.progress || 0,
                        nextWorkout: data.workoutPlan.nextWorkout || '',
                        workouts: data.workoutPlan.workouts || []
                    });
                } else {
                    console.error('Failed to fetch member plan');
                }
            } catch (err) {
                console.error('Error fetching member plan', err);
            }
        };
        fetchPlan();
    }, [user?.id]);

    // workoutPlan state is now managed via useEffect above

    return (
        <div className="flex flex-col gap-4 sm:gap-6">
            {/* Header */}
            <header>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">My Plan</h1>
                <p className="text-gray-400 mt-1">View your membership and workout plan details</p>
            </header>

            {/* Membership Card */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-gradient-to-br from-primary/20 to-[#152310] rounded-xl p-4 sm:p-6 border border-primary/30">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-gray-400 text-sm">Current Plan</p>
                            <h2 className="text-white text-2xl sm:text-3xl font-bold">{myPlan.name}</h2>
                        </div>
                        <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full">{myPlan.status}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <p className="text-gray-400 text-xs">Start Date</p>
                            <p className="text-white font-medium">{myPlan.startDate}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs">End Date</p>
                            <p className="text-white font-medium">{myPlan.endDate}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs">Days Remaining</p>
                            <p className="text-primary font-bold text-lg">{myPlan.daysRemaining} days</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-xs">Price</p>
                            <p className="text-white font-medium">{myPlan.price}</p>
                        </div>
                    </div>
                    <button className="w-full py-3 bg-primary text-background-dark rounded-xl font-bold text-sm hover:opacity-90 transition-opacity">
                        Renew Membership
                    </button>
                </div>

                {/* Features */}
                <div className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831]">
                    <h3 className="text-white font-bold text-lg mb-4">Plan Features</h3>
                    <div className="space-y-3">
                        {myPlan.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <span className={`material-symbols-outlined text-lg ${feature.included ? 'text-primary' : 'text-gray-500'}`}>
                                    {feature.included ? 'check_circle' : 'cancel'}
                                </span>
                                <span className={feature.included ? 'text-white' : 'text-gray-500 line-through'}>{feature.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Workout Plan */}
            <div className="bg-[#152310] rounded-xl p-4 sm:p-6 border border-[#3f6831]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-white font-bold text-lg">{workoutPlan.name}</h3>
                        <p className="text-gray-400 text-sm">by {workoutPlan.trainer} • {workoutPlan.duration}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex-1 sm:w-32 bg-[#2c4922] rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${workoutPlan.progress}%` }} />
                        </div>
                        <span className="text-primary font-bold text-sm">{workoutPlan.progress}%</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {workoutPlan.workouts.map((workout, index) => (
                        <div key={index} className={`p-4 rounded-xl border ${workout.completed ? 'bg-primary/10 border-primary/30' : 'bg-[#2c4922]/30 border-[#3f6831]'}`}>
                            <p className="text-gray-400 text-xs mb-1">{workout.day}</p>
                            <p className={`font-medium text-sm ${workout.completed ? 'text-primary' : 'text-white'}`}>{workout.name}</p>
                            {workout.completed && (
                                <span className="material-symbols-outlined text-primary text-lg mt-1">check_circle</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
