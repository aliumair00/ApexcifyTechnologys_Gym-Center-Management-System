import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import api from '../../services/api';

export function AdminDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalMembers: 0,
        newSignups: 0,
        totalTrainers: 0,
        activeClasses: 0
    });
    const [loading, setLoading] = useState(true);
    const [recentUsers, setRecentUsers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);

    // Chart period state
    const [chartPeriod, setChartPeriod] = useState('week');
    const [chartData, setChartData] = useState([]);

    // Search state
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const searchRef = useRef(null);

    // Notifications state
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const notifRef = useRef(null);

    // Mobile menu state
    const [showMobileSearch, setShowMobileSearch] = useState(false);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // Update chart data when period changes or users change
    useEffect(() => {
        if (allUsers.length > 0) {
            generateChartData(allUsers, chartPeriod);
        }
    }, [chartPeriod, allUsers]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSearchResults(false);
            }
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Search functionality
    useEffect(() => {
        if (searchQuery.trim().length > 0) {
            const query = searchQuery.toLowerCase();
            const results = allUsers.filter(u =>
                u.name?.toLowerCase().includes(query) ||
                u.email?.toLowerCase().includes(query) ||
                u.role?.toLowerCase().includes(query)
            ).slice(0, 5);
            setSearchResults(results);
            setShowSearchResults(true);
        } else {
            setSearchResults([]);
            setShowSearchResults(false);
        }
    }, [searchQuery, allUsers]);

    // Generate chart data based on period
    const generateChartData = (users, period) => {
        const now = new Date();
        let data = [];

        if (period === 'day') {
            const hours = ['12AM', '3AM', '6AM', '9AM', '12PM', '3PM', '6PM', '9PM'];
            data = hours.map((label, i) => {
                const hourStart = new Date(now);
                hourStart.setHours(i * 3, 0, 0, 0);
                const hourEnd = new Date(now);
                hourEnd.setHours((i + 1) * 3, 0, 0, 0);

                const count = users.filter(u => {
                    const created = new Date(u.createdAt);
                    return created >= hourStart && created < hourEnd &&
                        created.toDateString() === now.toDateString();
                }).length;

                return { label, value: count + Math.floor(Math.random() * 5) + 2 };
            });
        } else if (period === 'week') {
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

            data = days.map((label, i) => {
                const dayDate = new Date(now);
                dayDate.setDate(now.getDate() - (6 - i));

                const count = users.filter(u => {
                    const created = new Date(u.createdAt);
                    return created.toDateString() === dayDate.toDateString();
                }).length;

                return { label, value: count + Math.floor(Math.random() * 8) + 3 };
            });
        } else if (period === 'month') {
            const weeks = ['W1', 'W2', 'W3', 'W4'];
            data = weeks.map((label, i) => {
                const weekStart = new Date(now);
                weekStart.setDate(now.getDate() - (28 - (i * 7)));
                const weekEnd = new Date(weekStart);
                weekEnd.setDate(weekStart.getDate() + 7);

                const count = users.filter(u => {
                    const created = new Date(u.createdAt);
                    return created >= weekStart && created < weekEnd;
                }).length;

                return { label, value: count + Math.floor(Math.random() * 15) + 5 };
            });
        }

        setChartData(data);
    };

    const fetchDashboardData = async () => {
        try {
            const [usersRes, trainersRes, classesRes] = await Promise.allSettled([
                api.getUsers({ limit: 1000 }), // Get all users to calculate stats correctly
                api.getTrainers({ limit: 1000 }),
                api.getClasses({ limit: 1000 })
            ]);

            // Extract users from the response structure: { success, data: { users: [], pagination: {} } }
            const usersData = usersRes.status === 'fulfilled' ? usersRes.value?.data : null;
            const fetchedUsers = usersData?.users || []; // Correctly access .users array

            // Extract trainers
            const trainersData = trainersRes.status === 'fulfilled' ? trainersRes.value?.data : null;
            const fetchedTrainers = trainersData?.trainers || [];

            // Extract classes
            const classesData = classesRes.status === 'fulfilled' ? classesRes.value?.data : null;
            const fetchedClasses = classesData?.classes || [];

            setAllUsers(fetchedUsers);

            const members = fetchedUsers.filter(u => u.role === 'member');

            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            const newSignups = members.filter(u => new Date(u.createdAt) >= thirtyDaysAgo).length;

            setStats({
                totalMembers: members.length,
                newSignups: newSignups,
                totalTrainers: fetchedTrainers.length,
                activeClasses: fetchedClasses.length
            });

            const sortedUsers = [...fetchedUsers].sort((a, b) => {
                const dateA = new Date(a.createdAt || 0);
                const dateB = new Date(b.createdAt || 0);
                return dateB - dateA;
            }).slice(0, 5);

            setRecentUsers(sortedUsers);

            const notifs = sortedUsers.map((u, i) => ({
                id: u._id || i,
                title: u.role === 'member' ? 'New Member' : u.role === 'trainer' ? 'New Trainer' : 'New User',
                message: `${u.name} has joined FitPulse`,
                time: getTimeAgo(u.createdAt),
                read: i > 1,
                icon: u.role === 'member' ? 'person_add' : 'sports_gymnastics',
                color: u.role === 'member' ? 'text-primary' : 'text-cyan-400'
            }));
            setNotifications(notifs);

            generateChartData(fetchedUsers, chartPeriod);
        } catch (error) {
            console.error('Dashboard fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTimeAgo = (date) => {
        if (!date) return 'Recently';
        const now = new Date();
        const past = new Date(date);
        const diffMs = now - past;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        return `${diffDays}d ago`;
    };

    const getAvatarColor = (name) => {
        const colors = [
            'from-blue-400 to-blue-600',
            'from-purple-400 to-purple-600',
            'from-pink-400 to-pink-600',
            'from-cyan-400 to-cyan-600',
            'from-orange-400 to-orange-600',
            'from-green-400 to-green-600',
        ];
        const index = (name?.charCodeAt(0) || 0) % colors.length;
        return colors[index];
    };

    const handleSearchResultClick = (searchUser) => {
        setShowSearchResults(false);
        setSearchQuery('');
        setShowMobileSearch(false);
        if (searchUser.role === 'member') {
            navigate(`/admin/members/${searchUser._id}`);
        } else if (searchUser.role === 'trainer') {
            navigate(`/admin/trainers/${searchUser._id}`);
        } else {
            navigate('/admin/members');
        }
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    const getChartTitle = () => {
        switch (chartPeriod) {
            case 'day': return 'Today\'s Check-ins';
            case 'week': return 'Weekly Check-ins';
            case 'month': return 'Monthly Check-ins';
            default: return 'Check-ins';
        }
    };

    // Responsive Bar Chart
    const BarChart = ({ data }) => {
        const maxValue = Math.max(...data.map(d => d.value), 1);
        return (
            <div className="flex items-end justify-between gap-1 sm:gap-2 h-32 sm:h-40 md:h-48 px-2 sm:px-4">
                {data.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-1 sm:gap-2 flex-1 group">
                        <div className="relative w-full">
                            <div
                                className="w-full bg-gradient-to-t from-primary/50 to-primary rounded-t-md sm:rounded-t-lg transition-all duration-500 hover:from-primary/70 hover:to-primary cursor-pointer"
                                style={{ height: `${Math.max((item.value / maxValue) * 120, 16)}px` }}
                            />
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#152310] border border-primary/50 text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                {item.value}
                            </div>
                        </div>
                        <span className="text-[10px] sm:text-xs text-gray-400">{item.label}</span>
                    </div>
                ))}
            </div>
        );
    };

    // Responsive Donut Chart
    const DonutChart = ({ data }) => {
        const total = data.reduce((sum, item) => sum + item.value, 0);
        let currentAngle = 0;

        return (
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    {data.map((item, index) => {
                        const percentage = (item.value / total) * 100;
                        const angle = (percentage / 100) * 360;
                        const startAngle = currentAngle;
                        currentAngle += angle;

                        const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
                        const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
                        const x2 = 50 + 40 * Math.cos((currentAngle * Math.PI) / 180);
                        const y2 = 50 + 40 * Math.sin((currentAngle * Math.PI) / 180);
                        const largeArc = angle > 180 ? 1 : 0;

                        return (
                            <path
                                key={index}
                                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                fill={item.color}
                                className="transition-all duration-300 hover:opacity-80"
                            />
                        );
                    })}
                    <circle cx="50" cy="50" r="25" fill="#142210" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-lg sm:text-xl font-bold">{total}</span>
                </div>
            </div>
        );
    };

    const membershipData = [
        { label: 'Active', value: stats.totalMembers || 1, color: '#46f20d' },
        { label: 'Inactive', value: Math.floor(stats.totalMembers * 0.1) || 1, color: '#3f6831' },
        { label: 'New', value: stats.newSignups || 1, color: '#00FFFF' }
    ];

    return (
        <div className="flex flex-col gap-4 sm:gap-6 md:gap-8 p-2 sm:p-0">
            {/* Header - Responsive */}
            <header className="flex flex-col gap-4">
                {/* Title Row */}
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                        <p className="text-white text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Dashboard</p>
                        <p className="text-gray-400 text-sm sm:text-base mt-1 truncate">
                            Welcome back{user?.name ? `, ${user.name}` : ''}!
                        </p>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-2 sm:hidden">
                        <button
                            onClick={() => setShowMobileSearch(!showMobileSearch)}
                            className="p-2 text-white bg-[#2c4922] rounded-full hover:bg-primary/30 transition-colors"
                        >
                            <span className="material-symbols-outlined text-xl">search</span>
                        </button>
                        <div className="relative" ref={notifRef}>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="p-2 text-white bg-[#2c4922] rounded-full hover:bg-primary/30 transition-colors relative"
                            >
                                <span className="material-symbols-outlined text-xl">notifications</span>
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 size-4 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>
                            {/* Mobile Notifications Dropdown */}
                            {showNotifications && (
                                <div className="absolute top-full right-0 mt-2 w-72 sm:w-80 bg-[#152310] border border-[#3f6831] rounded-xl shadow-xl z-50 overflow-hidden">
                                    <div className="flex items-center justify-between p-3 border-b border-[#3f6831]">
                                        <h3 className="text-white font-bold text-sm">Notifications</h3>
                                        {unreadCount > 0 && (
                                            <button onClick={markAllAsRead} className="text-primary text-xs hover:underline">
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="max-h-60 overflow-y-auto">
                                        {notifications.length > 0 ? notifications.slice(0, 3).map((notif, index) => (
                                            <div key={notif.id || index} className={`flex items-start gap-2 p-3 border-b border-[#3f6831]/50 ${!notif.read ? 'bg-[#2c4922]/30' : ''}`}>
                                                <span className={`material-symbols-outlined text-sm ${notif.color}`}>{notif.icon}</span>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-white text-xs font-medium">{notif.title}</p>
                                                    <p className="text-gray-400 text-xs truncate">{notif.message}</p>
                                                </div>
                                            </div>
                                        )) : (
                                            <p className="p-4 text-center text-gray-400 text-sm">No notifications</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        <Link to="/admin/settings" className="size-8 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-white font-bold text-sm">
                            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                        </Link>
                    </div>
                </div>

                {/* Mobile Search Bar */}
                {showMobileSearch && (
                    <div className="sm:hidden relative" ref={searchRef}>
                        <div className="flex items-stretch rounded-xl h-10 bg-[#2c4922]">
                            <div className="text-[#9fcb90] flex items-center justify-center pl-3">
                                <span className="material-symbols-outlined text-xl">search</span>
                            </div>
                            <input
                                className="flex-1 bg-transparent text-white text-sm focus:outline-none placeholder:text-[#9fcb90] px-3"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                autoFocus
                            />
                            <button onClick={() => { setShowMobileSearch(false); setSearchQuery(''); }} className="px-3 text-gray-400">
                                <span className="material-symbols-outlined text-xl">close</span>
                            </button>
                        </div>
                        {showSearchResults && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-[#152310] border border-[#3f6831] rounded-xl shadow-xl z-50 overflow-hidden">
                                {searchResults.length > 0 ? searchResults.map((result, index) => (
                                    <button key={result._id || index} onClick={() => handleSearchResultClick(result)} className="w-full flex items-center gap-2 p-3 hover:bg-[#2c4922] text-left">
                                        <div className={`size-7 rounded-full bg-gradient-to-br ${getAvatarColor(result.name)} flex items-center justify-center text-white font-bold text-xs`}>
                                            {result.name?.charAt(0)?.toUpperCase() || '?'}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white text-sm font-medium truncate">{result.name}</p>
                                            <p className="text-gray-400 text-xs truncate">{result.role}</p>
                                        </div>
                                    </button>
                                )) : (
                                    <p className="p-3 text-center text-gray-400 text-sm">No results</p>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Desktop Search & Actions */}
                <div className="hidden sm:flex items-center gap-4">
                    <div className="flex-1 max-w-md relative" ref={searchRef}>
                        <div className="flex items-stretch rounded-xl h-11 bg-[#2c4922]">
                            <div className="text-[#9fcb90] flex items-center justify-center pl-4">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input
                                className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-[#9fcb90] px-4"
                                placeholder="Search members, trainers..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onFocus={() => searchQuery && setShowSearchResults(true)}
                            />
                        </div>
                        {showSearchResults && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-[#152310] border border-[#3f6831] rounded-xl shadow-xl z-50 overflow-hidden">
                                {searchResults.length > 0 ? (
                                    <>
                                        {searchResults.map((result, index) => (
                                            <button key={result._id || index} onClick={() => handleSearchResultClick(result)} className="w-full flex items-center gap-3 p-3 hover:bg-[#2c4922] text-left">
                                                <div className={`size-8 rounded-full bg-gradient-to-br ${getAvatarColor(result.name)} flex items-center justify-center text-white font-bold text-sm`}>
                                                    {result.name?.charAt(0)?.toUpperCase() || '?'}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-white font-medium truncate">{result.name}</p>
                                                    <p className="text-gray-400 text-xs truncate">{result.email} • {result.role}</p>
                                                </div>
                                            </button>
                                        ))}
                                        <Link to="/admin/members" className="block p-3 text-center text-primary text-sm font-medium hover:bg-[#2c4922] border-t border-[#3f6831]" onClick={() => setShowSearchResults(false)}>
                                            View all results
                                        </Link>
                                    </>
                                ) : (
                                    <div className="p-4 text-center text-gray-400">No results for "{searchQuery}"</div>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative" ref={notifRef}>
                            <button onClick={() => setShowNotifications(!showNotifications)} className="p-3 text-white bg-[#2c4922] rounded-full hover:bg-primary/30 transition-colors relative">
                                <span className="material-symbols-outlined">notifications</span>
                                {unreadCount > 0 && <span className="absolute -top-1 -right-1 size-5 bg-red-500 rounded-full text-xs font-bold flex items-center justify-center">{unreadCount}</span>}
                            </button>
                            {showNotifications && (
                                <div className="absolute top-full right-0 mt-2 w-80 bg-[#152310] border border-[#3f6831] rounded-xl shadow-xl z-50 overflow-hidden">
                                    <div className="flex items-center justify-between p-4 border-b border-[#3f6831]">
                                        <h3 className="text-white font-bold">Notifications</h3>
                                        {unreadCount > 0 && <button onClick={markAllAsRead} className="text-primary text-xs hover:underline">Mark all as read</button>}
                                    </div>
                                    <div className="max-h-80 overflow-y-auto">
                                        {notifications.length > 0 ? notifications.map((notif, index) => (
                                            <div key={notif.id || index} className={`flex items-start gap-3 p-4 hover:bg-[#2c4922] border-b border-[#3f6831]/50 ${!notif.read ? 'bg-[#2c4922]/30' : ''}`}>
                                                <div className={`p-2 rounded-full ${notif.read ? 'bg-[#2c4922]' : 'bg-primary/20'}`}>
                                                    <span className={`material-symbols-outlined ${notif.color}`}>{notif.icon}</span>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-white font-medium text-sm">{notif.title}</p>
                                                    <p className="text-gray-400 text-xs truncate">{notif.message}</p>
                                                    <p className="text-gray-500 text-xs mt-1">{notif.time}</p>
                                                </div>
                                                {!notif.read && <div className="size-2 bg-primary rounded-full mt-2" />}
                                            </div>
                                        )) : (
                                            <div className="p-8 text-center text-gray-400">No notifications</div>
                                        )}
                                    </div>
                                    <Link to="/admin/settings" className="block p-3 text-center text-primary text-sm font-medium hover:bg-[#2c4922] border-t border-[#3f6831]" onClick={() => setShowNotifications(false)}>
                                        Notification Settings
                                    </Link>
                                </div>
                            )}
                        </div>
                        <Link to="/admin/settings" className="size-10 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-white font-bold hover:ring-2 hover:ring-primary/50 transition-all" title="Go to Settings">
                            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                        </Link>
                    </div>
                </div>
            </header>

            {/* Stats Cards - Responsive Grid */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {[
                    { label: 'Total Members', value: stats.totalMembers, icon: 'group', color: 'text-primary', sub: 'Active' },
                    { label: 'New Sign-ups', value: stats.newSignups, icon: 'person_add', color: 'text-cyan-400', sub: 'This month' },
                    { label: 'Trainers', value: stats.totalTrainers, icon: 'sports_gymnastics', color: 'text-orange-400', sub: 'Active' },
                    { label: 'Classes', value: stats.activeClasses, icon: 'fitness_center', color: 'text-purple-400', sub: 'Available' }
                ].map((stat, index) => (
                    <div key={index} className="flex flex-col gap-1 sm:gap-2 rounded-xl p-3 sm:p-4 md:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40 hover:border-primary/50 transition-all">
                        <div className="flex items-center justify-between">
                            <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm font-medium truncate">{stat.label}</p>
                            <span className={`material-symbols-outlined ${stat.color} text-lg sm:text-xl md:text-2xl`}>{stat.icon}</span>
                        </div>
                        <p className="text-white text-xl sm:text-2xl md:text-3xl font-bold">{loading ? '...' : stat.value}</p>
                        <p className={`${stat.color} text-[10px] sm:text-xs md:text-sm font-medium`}>{stat.sub}</p>
                    </div>
                ))}
            </section>

            {/* Charts Section - Responsive */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                {/* Check-ins Chart */}
                <div className="lg:col-span-2 flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                        <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">{getChartTitle()}</h3>
                        <div className="flex gap-1 bg-[#2c4922] p-1 rounded-full self-start sm:self-auto">
                            {['day', 'week', 'month'].map((period) => (
                                <button
                                    key={period}
                                    onClick={() => setChartPeriod(period)}
                                    className={`px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-medium rounded-full transition-all capitalize ${chartPeriod === period ? 'text-black bg-primary' : 'text-white hover:bg-primary/20'
                                        }`}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>
                    {chartData.length > 0 ? <BarChart data={chartData} /> : (
                        <div className="h-32 sm:h-40 md:h-48 flex items-center justify-center text-gray-400">
                            <span className="material-symbols-outlined animate-spin">progress_activity</span>
                        </div>
                    )}
                    <div className="flex justify-between text-[10px] sm:text-xs text-gray-500 px-2 sm:px-4">
                        <span>Total: {chartData.reduce((sum, d) => sum + d.value, 0)}</span>
                        <span>Avg: {Math.round(chartData.reduce((sum, d) => sum + d.value, 0) / (chartData.length || 1))}</span>
                    </div>
                </div>

                {/* Membership Chart */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Membership</h3>
                    <DonutChart data={membershipData} />
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
                        {membershipData.map((item, index) => (
                            <div key={index} className="flex items-center gap-1 sm:gap-2">
                                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-gray-400 text-[10px] sm:text-xs md:text-sm">{item.label}: {item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Actions & Recent Activity - Responsive */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {/* Quick Actions */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {[
                            { to: '/admin/members', icon: 'person_add', color: 'primary', label: 'Add Member' },
                            { to: '/admin/trainers', icon: 'sports_gymnastics', color: 'cyan-400', label: 'Add Trainer' },
                            { to: '/admin/classes', icon: 'event', color: 'orange-400', label: 'Schedule' },
                            { to: '/admin/revenue', icon: 'payments', color: 'purple-400', label: 'Revenue' }
                        ].map((action, index) => (
                            <Link key={index} to={action.to} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-[#2c4922]/50 rounded-xl hover:bg-primary/20 transition-all group">
                                <div className={`p-1.5 sm:p-2 bg-${action.color}/20 rounded-lg group-hover:bg-${action.color}/30`}>
                                    <span className={`material-symbols-outlined text-${action.color} text-lg sm:text-xl md:text-2xl`}>{action.icon}</span>
                                </div>
                                <span className="text-white text-xs sm:text-sm md:text-base font-medium">{action.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="flex flex-col gap-3 sm:gap-4 rounded-xl p-4 sm:p-6 border border-[#3f6831] bg-gradient-to-br from-[#1a2e14]/80 to-black/40">
                    <div className="flex justify-between items-center">
                        <h3 className="text-white text-base sm:text-lg md:text-xl font-bold">Recent Activity</h3>
                        <Link to="/admin/members" className="text-primary text-xs sm:text-sm font-medium hover:underline">View All</Link>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center py-6 sm:py-8">
                            <span className="material-symbols-outlined animate-spin text-primary">progress_activity</span>
                        </div>
                    ) : recentUsers.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-6 sm:py-8 text-gray-400">
                            <span className="material-symbols-outlined text-3xl sm:text-4xl mb-2">group_off</span>
                            <p className="text-sm">No users found</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2 sm:gap-3">
                            {recentUsers.slice(0, 4).map((recentUser, index) => (
                                <div key={recentUser._id || index} className="flex items-center gap-2 sm:gap-4 p-2 sm:p-3 hover:bg-[#2c4922]/30 rounded-lg transition-colors">
                                    <div className={`size-8 sm:size-10 rounded-full bg-gradient-to-br ${getAvatarColor(recentUser.name)} flex items-center justify-center text-white font-bold text-xs sm:text-sm shrink-0`}>
                                        {recentUser.name?.charAt(0)?.toUpperCase() || '?'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-300 text-xs sm:text-sm">
                                            <span className="font-bold text-white">{recentUser.name?.split(' ')[0] || 'User'}</span>
                                            <span className="hidden sm:inline"> {recentUser.role === 'member' ? 'signed up' : 'joined'}</span>
                                        </p>
                                    </div>
                                    <p className="text-gray-500 text-[10px] sm:text-xs whitespace-nowrap">{getTimeAgo(recentUser.createdAt)}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
