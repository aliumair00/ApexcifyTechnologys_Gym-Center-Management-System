import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './Button';
import { useAuth } from '../context/useAuth';

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const profileRef = useRef(null);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const getDashboardPath = () => {
        if (user?.role === 'admin') return '/admin';
        if (user?.role === 'trainer') return '/trainer';
        return '/member';
    };

    const getAvatarColor = () => {
        if (user?.role === 'admin') return 'from-purple-400 to-purple-600';
        if (user?.role === 'trainer') return 'from-orange-400 to-orange-600';
        return 'from-cyan-400 to-cyan-600';
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-background-dark/80 backdrop-blur-sm">
            <div className="flex items-center justify-between px-4 py-3 sm:px-8 lg:px-16">
                <Link to="/" className="flex items-center gap-3 text-white">
                    <div className="size-6 text-primary">
                        <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_6_330)">
                                <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
                            </g>
                            <defs>
                                <clipPath id="clip0_6_330">
                                    <rect fill="white" height="48" width="48"></rect>
                                </clipPath>
                            </defs>
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold leading-tight tracking-tight">FitPulse</h2>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden flex-1 items-center justify-end gap-8 md:flex">
                    <nav className="flex items-center gap-9">
                        <Link to="/features" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Features</Link>
                        <Link to="/pricing" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Pricing</Link>
                        <Link to="/about" className="text-sm font-medium text-white/80 transition-colors hover:text-white">About</Link>
                    </nav>
                    
                    {/* Show user profile or login buttons */}
                    {user ? (
                        <div className="relative" ref={profileRef}>
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#2c4922]/50 hover:bg-[#2c4922] transition-colors"
                            >
                                <div className={`size-8 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center text-white font-bold text-sm`}>
                                    {user.name?.charAt(0).toUpperCase() || 'U'}
                                </div>
                                <div className="text-left hidden lg:block">
                                    <p className="text-white text-sm font-medium">{user.name}</p>
                                    <p className="text-gray-400 text-xs capitalize">{user.role}</p>
                                </div>
                                <span className="material-symbols-outlined text-white/70 text-lg">expand_more</span>
                            </button>

                            {/* Profile Dropdown */}
                            {isProfileOpen && (
                                <div className="absolute right-0 top-full mt-2 w-56 bg-[#152310] border border-[#3f6831] rounded-xl shadow-xl z-50 overflow-hidden">
                                    <div className="p-4 border-b border-[#3f6831]">
                                        <p className="text-white font-medium">{user.name}</p>
                                        <p className="text-gray-400 text-sm">{user.email}</p>
                                        <span className="inline-block mt-1 px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full capitalize">{user.role}</span>
                                    </div>
                                    <div className="p-2">
                                        <Link
                                            to={getDashboardPath()}
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 px-3 py-2 text-white hover:bg-[#2c4922] rounded-lg transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-primary text-xl">dashboard</span>
                                            Go to Dashboard
                                        </Link>
                                        <Link
                                            to={`${getDashboardPath()}/settings`}
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 px-3 py-2 text-white hover:bg-[#2c4922] rounded-lg transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-gray-400 text-xl">settings</span>
                                            Settings
                                        </Link>
                                    </div>
                                    <div className="p-2 border-t border-[#3f6831]">
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors w-full"
                                        >
                                            <span className="material-symbols-outlined text-xl">logout</span>
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex gap-4">
                            <Link to="/login">
                                <Button variant="ghost">Login</Button>
                            </Link>
                            <Link to="/book-demo">
                                <Button>Book a Demo</Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-2 md:hidden">
                    {user && (
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className={`size-9 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center text-white font-bold text-sm`}
                        >
                            {user.name?.charAt(0).toUpperCase() || 'U'}
                        </button>
                    )}
                    <button
                        onClick={toggleMenu}
                        className="flex items-center justify-center p-2 text-white"
                        aria-label="Toggle menu"
                    >
                        <span className="material-symbols-outlined text-2xl">
                            {isMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Profile Dropdown */}
            {user && isProfileOpen && (
                <div className="md:hidden absolute right-4 top-16 w-56 bg-[#152310] border border-[#3f6831] rounded-xl shadow-xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-[#3f6831]">
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-gray-400 text-sm">{user.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full capitalize">{user.role}</span>
                    </div>
                    <div className="p-2">
                        <Link
                            to={getDashboardPath()}
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 text-white hover:bg-[#2c4922] rounded-lg transition-colors"
                        >
                            <span className="material-symbols-outlined text-primary text-xl">dashboard</span>
                            Go to Dashboard
                        </Link>
                        <Link
                            to={`${getDashboardPath()}/settings`}
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 text-white hover:bg-[#2c4922] rounded-lg transition-colors"
                        >
                            <span className="material-symbols-outlined text-gray-400 text-xl">settings</span>
                            Settings
                        </Link>
                    </div>
                    <div className="p-2 border-t border-[#3f6831]">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors w-full"
                        >
                            <span className="material-symbols-outlined text-xl">logout</span>
                            Sign Out
                        </button>
                    </div>
                </div>
            )}

            {/* Mobile Menu */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <nav className="flex flex-col gap-1 px-4 pb-4">
                    <Link
                        to="/features"
                        onClick={closeMenu}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <span className="material-symbols-outlined text-primary">star</span>
                        Features
                    </Link>
                    <Link
                        to="/pricing"
                        onClick={closeMenu}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <span className="material-symbols-outlined text-primary">payments</span>
                        Pricing
                    </Link>
                    <Link
                        to="/about"
                        onClick={closeMenu}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                        <span className="material-symbols-outlined text-primary">info</span>
                        About
                    </Link>

                    {user ? (
                        <>
                            <div className="my-2 border-t border-white/10"></div>
                            <Link
                                to={getDashboardPath()}
                                onClick={closeMenu}
                                className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                <span className="material-symbols-outlined text-primary">dashboard</span>
                                My Dashboard
                            </Link>
                            <button
                                onClick={() => { handleLogout(); closeMenu(); }}
                                className="flex items-center gap-3 rounded-lg px-4 py-3 text-red-400 transition-colors hover:bg-red-500/10 w-full text-left"
                            >
                                <span className="material-symbols-outlined">logout</span>
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <>
                            <div className="my-2 border-t border-white/10"></div>
                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="flex items-center gap-3 rounded-lg px-4 py-3 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                <span className="material-symbols-outlined text-primary">login</span>
                                Login
                            </Link>
                            <Link to="/book-demo" onClick={closeMenu} className="mt-2">
                                <Button className="w-full justify-center">Book a Demo</Button>
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
