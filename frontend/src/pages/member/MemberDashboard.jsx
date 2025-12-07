import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

export function MemberDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({ workoutsThisMonth: 0, streak: 0, classesBooked: 0, membershipDays: 0 });
    const [upcomingClasses, setUpcomingClasses] = useState([]);
    const [weeklyProgress, setWeeklyProgress] = useState([]);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const [myPlan, setMyPlan] = useState({ name: '', status: '', expiresIn: '', features: [] });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const resStats = await fetch('/api/member/stats');
                if (resStats.ok) {
                    const data = await resStats.json();
                    setStats(data);
                }
                const resClasses = await fetch('/api/classes/upcoming');
                if (resClasses.ok) {
                    const data = await resClasses.json();
                    setUpcomingClasses(data);
                }
                const resProgress = await fetch('/api/member/progress');
                if (resProgress.ok) {
                    const data = await resProgress.json();
                    setWeeklyProgress(data.weeklyProgress || []);
                }
                const resPlan = await fetch('/api/subscription/active');
                if (resPlan.ok) {
                    const data = await resPlan.json();
                    setMyPlan({
                        name: data.planName,
                        status: data.status,
                        expiresIn: data.expiresIn,
                        features: data.features || []
                    });
                }
            } catch (err) {
                console.error('Failed to fetch member dashboard data', err);
            }
        };
        fetchData();
    }, []);


    return (
        <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">My Dashboard</h1>
                    <p className="text-gray-400 mt-1">Welcome back, {user?.name || 'Member'}! Track your fitness journey.</p>
                </div>
                <div className="flex gap-2 sm:gap-3">
                    <Link
                        to="/"
                        className="flex items-center gap-2 px-4 h-10 sm:h-12 bg-[#2c4922] text-white rounded-full font-bold text-sm hover:bg-primary/20 transition-colors border border-[#3f6831]"
                    >
                        <span className="material-symbols-outlined">home</span>
                        <span className="hidden sm:inline">Home</span>
                    </Link>
                    <Link
                        to="/member/book"
                        className="flex items-center gap-2 px-4 sm:px-6 h-10 sm:h-12 bg-primary text-background-dark rounded-full font-bold text-sm hover:opacity-90 transition-opacity"
                    >
                        <span className="material-symbols-outlined">add</span>
                        <span>Book Class</span>
                    </Link>
                </div>
            </header>

            {/* Stats Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {[
                    { label: 'Workouts', value: stats.workoutsThisMonth, icon: 'fitness_center', color: 'text-primary', sub: 'This month' },
                    { label: 'Streak', value: `${stats.streak} days`, icon: 'local_fire_department', color: 'text-orange-400', sub: 'Keep it up!' },
                    { label: 'Classes', value: stats.classesBooked, icon: 'event', color: 'text-cyan-400', sub: 'Upcoming' },
                    { label: 'Membership', value: `${stats.membershipDays}d`, icon: 'card_membership', color: 'text-purple-400', sub: 'Remaining' }
                ].map((stat, index) => (
                    <div key={index} className="flex flex-col gap-1 sm:gap-2 rounded-xl p-3 sm:p-4 md:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm font-medium">{stat.label}</p>
                            <span className={`material-symbols-outlined ${stat.color} text-lg sm:text-xl md:text-2xl`}>{stat.icon}</span>
                        </div>
                        <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold">{stat.value}</p>
                        <p className={`${stat.color} text-[10px] sm:text-xs md:text-sm font-medium`}>{stat.sub}</p>
                    </div>
                ))}
            </section>

            {/* Main Content Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                {/* Weekly Progress Chart */}
                <div className="lg:col-span-2 flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Weekly Progress</h3>
                    <div className="flex items-end justify-between gap-1 sm:gap-2 h-32 sm:h-48 px-2">
                        {weeklyProgress.map((value, index) => (
                            <div key={index} className="flex flex-col items-center gap-2 flex-1 group">
                                <div className="relative w-full">
                                    <div
                                        className="w-full bg-gradient-to-t from-primary/50 to-primary rounded-t-md sm:rounded-t-lg transition-all duration-300 hover:from-primary/70 hover:to-primary cursor-pointer"
                                        style={{ height: `${Math.max(value * 1.5, 8)}px` }}
                                    />
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#152310] border border-primary/50 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        {value}%
                                    </div>
                                </div>
                                <span className="text-[10px] sm:text-xs text-gray-400">{days[index]}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm text-center">Activity completion percentage</p>
                </div>

                {/* Membership Card */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent">
                    <div className="flex items-center justify-between">
                        <h3 className="text-white text-base sm:text-lg font-bold">My Plan</h3>
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full">{myPlan.status}</span>
                    </div>
                    <div>
                        <p className="text-white text-xl sm:text-2xl font-bold">{myPlan.name}</p>
                        <p className="text-gray-400 text-sm mt-1">Expires in {myPlan.expiresIn}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {myPlan.features.map((feature, index) => (
                            <span key={index} className="flex items-center gap-1 text-xs text-gray-300 bg-[#2c4922]/50 px-2 py-1 rounded-full">
                                <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                                {feature}
                            </span>
                        ))}
                    </div>
                    <Link to="/member/billing" className="mt-2 flex items-center justify-center gap-2 py-2 px-4 bg-primary text-background-dark rounded-full font-bold text-sm hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-lg">credit_card</span>
                        Manage Plan
                    </Link>
                </div>
            </section>

            {/* Upcoming Classes & Quick Actions */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Upcoming Classes */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <div className="flex justify-between items-center">
                        <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Upcoming Classes</h3>
                        <Link to="/member/book" className="text-primary text-xs sm:text-sm font-medium hover:underline">Book More</Link>
                    </div>
                    <div className="flex flex-col gap-2 sm:gap-3">
                        {upcomingClasses.map((classItem) => (
                            <div key={classItem.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#2c4922]/30 rounded-xl border-l-4 border-primary hover:bg-[#2c4922]/50 transition-colors">
                                <div className="flex flex-col items-center justify-center rounded-lg bg-primary/20 p-2 min-w-[48px] text-center">
                                    <span className="text-xs font-bold text-primary">{classItem.date}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-white text-sm sm:text-base truncate">{classItem.name}</h4>
                                    <p className="text-xs sm:text-sm text-gray-400">{classItem.time}</p>
                                    <p className="text-xs text-gray-500">{classItem.trainer} • {classItem.location}</p>
                                </div>
                                <button className="p-1.5 sm:p-2 rounded-full hover:bg-red-500/20 transition-colors text-red-400">
                                    <span className="material-symbols-outlined text-lg sm:text-xl">close</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {[
                            { to: '/member/book', icon: 'calendar_today', color: 'primary', label: 'Book Class' },
                            { to: '/member/plan', icon: 'fitness_center', color: 'cyan-400', label: 'My Plan' },
                            { to: '/member/check-in', icon: 'qr_code', color: 'orange-400', label: 'Check-in' },
                            { to: '/member/billing', icon: 'credit_card', color: 'purple-400', label: 'Billing' }
                        ].map((action, index) => (
                            <Link key={index} to={action.to} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-[#2c4922]/50 rounded-xl hover:bg-primary/20 transition-all group">
                                <div className={`p-1.5 sm:p-2 bg-${action.color}/20 rounded-lg`}>
                                    <span className={`material-symbols-outlined text-${action.color} text-lg sm:text-xl md:text-2xl`}>{action.icon}</span>
                                </div>
                                <span className="text-white text-xs sm:text-sm md:text-base font-medium">{action.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
