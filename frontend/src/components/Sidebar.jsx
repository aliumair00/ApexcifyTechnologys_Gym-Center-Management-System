import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useAuth } from '../context/useAuth';

const sidebarItems = {
    admin: [
        { icon: "dashboard", label: 'Dashboard', href: '/admin' },
        { icon: "group", label: 'Members', href: '/admin/members' },
        { icon: "sports_gymnastics", label: 'Trainers', href: '/admin/trainers' },
        { icon: "fitness_center", label: 'Classes', href: '/admin/classes' },
        { icon: "payments", label: 'Revenue', href: '/admin/revenue' },
        { icon: "settings", label: 'Settings', href: '/admin/settings' },
    ],
    trainer: [
        { icon: "home", label: 'Home', href: '/', isHome: true },
        { icon: "dashboard", label: 'Dashboard', href: '/trainer' },
        { icon: "group", label: 'My Clients', href: '/trainer/clients' },
        { icon: "calendar_today", label: 'Schedule', href: '/trainer/schedule' },
        { icon: "fitness_center", label: 'Workouts', href: '/trainer/workouts' },
        { icon: "restaurant_menu", label: 'Diet Plans', href: '/trainer/diets' },
        { icon: "settings", label: 'Settings', href: '/trainer/settings' },
    ],
    member: [
        { icon: "home", label: 'Home', href: '/', isHome: true },
        { icon: "dashboard", label: 'Dashboard', href: '/member' },
        { icon: "calendar_today", label: 'Book Class', href: '/member/book' },
        { icon: "fitness_center", label: 'My Plan', href: '/member/plan' },
        { icon: "qr_code", label: 'Check-in', href: '/member/check-in' },
        { icon: "credit_card", label: 'Billing', href: '/member/billing' },
        { icon: "settings", label: 'Settings', href: '/member/settings' },
    ]
};

export function Sidebar({ role = 'member' }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    const items = sidebarItems[role] || sidebarItems.member;
    const [isOpen, setIsOpen] = useState(false);

    // Close sidebar on route change (mobile)
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // Close sidebar when clicking outside on mobile
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <>
            {/* Mobile Menu Button - Fixed at top */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-4 left-4 z-50 lg:hidden p-2 bg-[#2c4922] text-white rounded-lg border border-[#3f6831] shadow-lg hover:bg-primary/30 transition-colors"
                aria-label="Toggle menu"
            >
                <span className="material-symbols-outlined text-2xl">
                    {isOpen ? 'close' : 'menu'}
                </span>
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen w-64 bg-gradient-to-b from-[#152310] to-[#0d1a08] p-4 flex flex-col justify-between border-r border-[#2c4922] transition-transform duration-300 ease-in-out",
                    // Mobile: hidden by default, slide in when open
                    "lg:translate-x-0",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex flex-col gap-8">
                    {/* Logo - with padding for mobile close button */}
                    <div className="flex items-center gap-3 px-3 pt-10 lg:pt-0">
                        <div className="size-10 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#142210] text-xl">fitness_center</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-white text-base font-bold leading-normal">FitPulse</h1>
                            <p className="text-primary/70 text-sm font-normal leading-normal">{role.charAt(0).toUpperCase() + role.slice(1)} Panel</p>
                        </div>
                    </div>

                    <nav className="flex flex-col gap-1">
                        {items.map((item) => {
                            const isActive = item.isHome
                                ? location.pathname === '/'
                                : location.pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    to={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                                        item.isHome
                                            ? "text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 border border-transparent hover:border-cyan-500/30"
                                            : isActive
                                                ? "bg-primary/20 text-primary border border-primary/30"
                                                : "text-gray-300 hover:bg-primary/10 hover:text-white border border-transparent"
                                    )}
                                >
                                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                    <p className="text-sm font-medium leading-normal">{item.label}</p>
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="flex flex-col gap-2">
                    {/* User Profile */}
                    <div className="flex items-center gap-3 px-3 py-2 mb-2 bg-[#2c4922]/30 rounded-xl">
                        <div className="size-9 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-white font-bold text-sm">
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-medium truncate">{user?.name || 'User'}</p>
                            <p className="text-gray-400 text-xs truncate">{user?.email || ''}</p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 text-red-400 hover:bg-red-500/10 rounded-xl w-full transition-all duration-200 border border-transparent hover:border-red-500/30"
                    >
                        <span className="material-symbols-outlined text-xl">logout</span>
                        <p className="text-sm font-medium leading-normal">Logout</p>
                    </button>
                </div>
            </aside>
        </>
    );
}
