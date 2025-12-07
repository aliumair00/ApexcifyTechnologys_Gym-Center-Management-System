import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import api from '../../services/api';

export function TrainerDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        activeClients: 0,
        classesToday: 0,
        hoursLogged: 0, // Placeholder
        upcomingClasses: 0
    });
    const [upcomingSchedule, setUpcomingSchedule] = useState([]);
    const [myClients, setMyClients] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                if (!user?.id) return;

                // Fetch Clients
                const clientsRes = await api.getTrainerMembers(user.id);
                // Note: getTrainerMembers returns { trainer: {}, members: [], totalMembers: 0 }
                const clients = clientsRes.members || [];
                setMyClients(clients.map(c => ({
                    id: c._id,
                    name: c.name,
                    plan: 'Personal Training', // Placeholder as member plan isn't directly in member object here
                    progress: Math.floor(Math.random() * 100), // Placeholder
                    lastSession: 'Recently' // Placeholder
                })));

                // Fetch Classes (Schedule)
                const classesRes = await api.getClasses({ instructor: user.id });
                const classes = classesRes.classes || [];

                // Process classes for stats and schedule
                const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                const today = new Date();
                const todayName = days[today.getDay()];

                const schedule = classes.map(c => ({
                    id: c._id,
                    name: c.name,
                    time: `${c.schedule.startTime} - ${c.schedule.endTime}`,
                    location: c.location || 'Main Gym',
                    date: c.schedule.dayOfWeek,
                    enrolled: c.enrolledMembers ? c.enrolledMembers.length : 0
                }));
                setUpcomingSchedule(schedule);

                // Stats
                const todayClassesCount = classes.filter(c => c.schedule.dayOfWeek === todayName).length;

                setStats({
                    activeClients: clientsRes.totalMembers || 0,
                    classesToday: todayClassesCount,
                    hoursLogged: 24, // Mock
                    upcomingClasses: classes.length
                });

            } catch (error) {
                console.error('Failed to fetch trainer dashboard data', error);
            }
        };

        fetchDashboardData();
    }, [user]);

    const getAvatarColor = (name) => {
        const colors = ['from-blue-400 to-blue-600', 'from-purple-400 to-purple-600', 'from-pink-400 to-pink-600', 'from-cyan-400 to-cyan-600', 'from-orange-400 to-orange-600'];
        return colors[(name?.charCodeAt(0) || 0) % colors.length];
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6 md:gap-8">
            {/* Header */}
            <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white">Trainer Dashboard</h1>
                    <p className="text-gray-400 mt-1">Welcome back, {user?.name || 'Trainer'}! Manage your schedule and clients.</p>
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
                        to="/trainer/schedule"
                        className="flex items-center gap-2 px-4 sm:px-6 h-10 sm:h-12 bg-primary text-background-dark rounded-full font-bold text-sm hover:opacity-90 transition-opacity"
                    >
                        <span className="material-symbols-outlined">calendar_today</span>
                        <span>View Schedule</span>
                    </Link>
                </div>
            </header>

            {/* Stats Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {[
                    { label: 'Active Clients', value: stats.activeClients, icon: 'group', color: 'text-primary' },
                    { label: 'Classes Today', value: stats.classesToday, icon: 'event', color: 'text-cyan-400' },
                    { label: 'Hours Logged', value: `${stats.hoursLogged}h`, icon: 'schedule', color: 'text-orange-400' },
                    { label: 'Upcoming', value: stats.upcomingClasses, icon: 'calendar_month', color: 'text-purple-400' }
                ].map((stat, index) => (
                    <div key={index} className="flex flex-col gap-1 sm:gap-2 rounded-xl p-3 sm:p-4 md:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm font-medium">{stat.label}</p>
                            <span className={`material-symbols-outlined ${stat.color} text-lg sm:text-xl md:text-2xl`}>{stat.icon}</span>
                        </div>
                        <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold">{stat.value}</p>
                    </div>
                ))}
            </section>

            {/* Main Content Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Upcoming Schedule */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <div className="flex justify-between items-center">
                        <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Today's Schedule</h3>
                        <Link to="/trainer/schedule" className="text-primary text-xs sm:text-sm font-medium hover:underline">View All</Link>
                    </div>
                    <div className="flex flex-col gap-2 sm:gap-3">
                        {upcomingSchedule.slice(0, 3).map((session) => (
                            <div key={session.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-[#2c4922]/30 rounded-xl hover:bg-[#2c4922]/50 transition-colors">
                                <div className="flex flex-col items-center justify-center rounded-lg bg-primary/20 p-2 sm:p-3 text-center min-w-[48px] sm:min-w-[60px]">
                                    <span className="text-[10px] sm:text-xs font-bold text-primary">{session.date}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-white text-sm sm:text-base truncate">{session.name}</h4>
                                    <p className="text-xs sm:text-sm text-gray-400">{session.time}</p>
                                    <p className="text-xs text-gray-500">{session.location} • {session.enrolled} enrolled</p>
                                </div>
                                <button className="p-2 rounded-full hover:bg-[#3f6831] transition-colors">
                                    <span className="material-symbols-outlined text-primary text-xl">arrow_forward</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* My Clients */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <div className="flex justify-between items-center">
                        <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">My Clients</h3>
                        <Link to="/trainer/clients" className="text-primary text-xs sm:text-sm font-medium hover:underline">View All</Link>
                    </div>
                    <div className="flex flex-col gap-2 sm:gap-3">
                        {myClients.map((client) => (
                            <div key={client.id} className="flex items-center gap-3 p-3 hover:bg-[#2c4922]/30 rounded-xl transition-colors">
                                <div className={`size-10 sm:size-12 rounded-full bg-gradient-to-br ${getAvatarColor(client.name)} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                                    {client.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-medium text-sm sm:text-base truncate">{client.name}</p>
                                    <p className="text-gray-400 text-xs sm:text-sm">{client.plan}</p>
                                </div>
                                <div className="text-right hidden sm:block">
                                    <p className="text-primary text-sm font-bold">{client.progress}%</p>
                                    <p className="text-gray-500 text-xs">{client.lastSession}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Actions */}
            <section className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Quick Actions</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                    {[
                        { to: '/trainer/clients', icon: 'group', color: 'primary', label: 'My Clients' },
                        { to: '/trainer/schedule', icon: 'calendar_today', color: 'cyan-400', label: 'Schedule' },
                        { to: '/trainer/workouts', icon: 'fitness_center', color: 'orange-400', label: 'Workouts' },
                        { to: '/trainer/diets', icon: 'restaurant_menu', color: 'purple-400', label: 'Diet Plans' }
                    ].map((action, index) => (
                        <Link key={index} to={action.to} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-[#2c4922]/50 rounded-xl hover:bg-primary/20 transition-all group">
                            <div className={`p-1.5 sm:p-2 bg-${action.color}/20 rounded-lg`}>
                                <span className={`material-symbols-outlined text-${action.color} text-lg sm:text-xl md:text-2xl`}>{action.icon}</span>
                            </div>
                            <span className="text-white text-xs sm:text-sm md:text-base font-medium">{action.label}</span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
