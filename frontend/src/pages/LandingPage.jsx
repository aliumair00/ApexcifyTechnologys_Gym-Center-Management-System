import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import dashboardPreview from '../assets/images/dashboard_preview.png';
import mobileAppPreview from '../assets/images/mobile_app_preview.png';

export function LandingPage() {
    const features = [
        { icon: 'fitness_center', title: "Trainer Management", desc: "Assign classes, manage schedules, and track trainer performance at a glance." },
        { icon: 'restaurant', title: "Workout & Diet Plans", desc: "Create and assign custom fitness and nutrition plans for members to follow." },
        { icon: 'qr_code_scanner', title: "QR Code Attendance", desc: "Seamless, touchless check-ins for members with a quick scan from their phone." },
        { icon: 'credit_card', title: "Stripe/PayPal Integration", desc: "Automate billing and accept payments securely with leading payment gateways." },
        { icon: 'forum', title: "Member Communication", desc: "Engage your community with built-in messaging, notifications, and email campaigns." },
        { icon: 'bar_chart', title: "Reporting & Analytics", desc: "Gain insights into your gym's health with comprehensive reports and dashboards." },
    ];

    const roleCards = [
        {
            title: "Admin",
            desc: "Full control over gym operations, including analytics, staff, and billing.",
            features: ["Manage Memberships & Billing", "View Comprehensive Analytics", "Customize System Settings"],
            gradient: "from-primary/20 to-transparent"
        },
        {
            title: "Trainer",
            desc: "Tools to manage your clients, track progress, and schedule sessions effectively.",
            features: ["Create Workout & Diet Plans", "Manage Class Schedules", "Communicate with Members"],
            gradient: "from-cyan-500/20 to-transparent"
        },
        {
            title: "Member",
            desc: "An engaging portal to book classes, track workouts, and stay on top of fitness goals.",
            features: ["Book Classes & Personal Training", "Access Workout History", "View Membership Details"],
            gradient: "from-purple-500/20 to-transparent"
        }
    ];

    const { user } = useAuth();
    const navigate = useNavigate();

    const handleFeatureClick = (featureTitle) => {
        if (!user) {
            navigate('/login');
            return;
        }

        const role = user.role;
        let dest = '/dashboard'; // default fallback

        switch (featureTitle) {
            case "Trainer Management":
                if (role === 'admin') dest = '/admin/trainers';
                else if (role === 'trainer') dest = '/trainer/clients';
                else dest = '/about';
                break;
            case "Workout & Diet Plans":
                if (role === 'admin') dest = '/admin/workout-plans';
                else if (role === 'trainer') dest = '/trainer/workouts';
                else if (role === 'member') dest = '/member/plan';
                break;
            case "QR Code Attendance":
                if (role === 'admin') dest = '/admin/attendance';
                else if (role === 'member') dest = '/member/check-in';
                else dest = '/about';
                break;
            case "Stripe/PayPal Integration":
                if (role === 'admin') dest = '/admin/revenue';
                else if (role === 'member') dest = '/member/billing';
                else dest = '/about';
                break;
            case "Member Communication":
                if (role === 'admin') dest = '/admin/announcements';
                else if (role === 'member') dest = '/member/dashboard';
                else dest = '/about';
                break;
            case "Reporting & Analytics":
                if (role === 'admin') dest = '/admin/revenue';
                else if (role === 'trainer') dest = '/trainer/dashboard';
                else dest = '/about';
                break;
            default:
                dest = role === 'admin' ? '/admin' : role === 'trainer' ? '/trainer' : '/member';
        }
        navigate(dest);
    };

    return (
        <div className="flex flex-col gap-20 pb-20">
            {/* Hero Section */}
            <section className="relative">
                <div
                    className="flex min-h-[calc(100vh-65px)] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center px-4 pb-10 text-center"
                    data-alt="High-quality image of athletes working out in a modern gym"
                    style={{ backgroundImage: 'linear-gradient(rgba(18, 18, 18, 0.8) 0%, rgba(18, 18, 18, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCLqqrcQZIpqGIjMrQvIalOevst_y-9NDtDfjVbS4rvRk0UQK8_CmvUYQP39zBBPbX_7j0eSJIi7zKjEuidIv0YIraZXSSadV4iRaVnkSYQBpwj_9ctLuGD17yCaT_qkj9PgPeufD0jEOe59b-8sxfJ6M-yTjaqvOmhMJNv_IhU1xqldgCNMY-gBUEDrq7Ygf9x0yeWEG2lR5ZbnWbDlpLkpGgXbh4Y9oCAfoly6mx6ZYx1rbgwkcL9950eWSwCV1BI9mZOHwG3z3g")' }}
                >
                    <div className="flex flex-col gap-4 text-center max-w-4xl">
                        <h1 className="text-white text-5xl font-black leading-tight tracking-[-0.033em] md:text-7xl">
                            Manage Your Gym, Empower Your Members
                        </h1>
                        <h2 className="text-white/80 text-base font-normal leading-normal md:text-lg">
                            Streamline your gym operations with our all-in-one management system.
                        </h2>
                    </div>
                    <div className="flex-wrap gap-4 flex mt-4">
                        <Link to="/book-demo">
                            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                                <span className="truncate">Book a Demo</span>
                            </button>
                        </Link>
                        <Link to="/login">
                            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-white/10 text-white text-base font-bold leading-normal tracking-[0.015em] border border-white/20 hover:bg-white/20 transition-colors">
                                <span className="truncate">Member Login</span>
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Dashboard Preview Section */}
            <section className="py-20 sm:py-24 lg:py-32 px-4">
                <div className="max-w-7xl mx-auto flex flex-col gap-12 items-center">
                    <div className="text-center max-w-3xl">
                        <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight tracking-[-0.015em]">Your entire gym, at a glance</h2>
                        <p className="text-white/70 mt-4 text-lg">Visualize performance, track progress, and make data-driven decisions with a beautiful, responsive dashboard.</p>
                    </div>
                    <div className="relative w-full flex items-center justify-center">
                        <img alt="A tablet screen showing the FitPulse dashboard with widgets for class schedules and attendance graphs." className="w-[80%] max-w-5xl rounded-xl shadow-2xl shadow-primary/10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrazmZ_8gJovp5wv6GvAPRhBvuYNxBO9ZMvvStU2UWTar1oem5mxYpcdRusu1ggEiNhUqi9tsS5EFju_2umlifCX4oFdMZa-NKIMqzglQOXvmubPQBWdSXJgoyASi42PvBiVLUR5FxZ79mipQwU9GsfEE82JIY6HMgWg7XhU1lEbrnJJ1Jam0HPgtv-YBWt_SzjBy48MjWe9pzmZxaIAjC3Ch2k-laAn4QPCwOCaTzDDFxK33Cer6uxFwPouyXPHSp24y_rhqp0TI" />
                        <img alt="A mobile screen showing the FitPulse dashboard with widgets for revenue stats." className="absolute -bottom-16 -right-4 w-[25%] max-w-[280px] rounded-xl shadow-2xl shadow-primary/10 hidden sm:block" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHaSFOa3lX7heFl0uG_YaBV5XfCWXCm755IKr0WSlOF5HXJbFVX26vIxIR0Rh75plFEE4Dv5u1IX4968SoDc4wFWwnvKBfOC60uQENGBaKEVJiuqPLh9RbTP4dA0eJgGG87EIKxDcAFH7vDSjton_ePW89vbfTmos4bPkvVSfXfLY4uEU0i2inCaVPq6US9rpFjkzSWH-EtuRXcPgJMwlUOi1OyAD6lCs7mj6UJL7JcvMpl92Uf1E7nAZ0jKpnMxRPVwat6FBTUDM" />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="px-4 mt-10">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-16 text-center">
                        <h2 className="text-4xl font-bold md:text-5xl">Powerful Features Built for Growth</h2>
                        <p className="mt-4 text-lg text-white/70">Everything you need to automate operations, engage members, and scale your fitness business.</p>
                    </div>
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                onClick={() => handleFeatureClick(feature.title)}
                                className="block"
                            >
                                <Card className="flex flex-col items-start gap-4 p-8 hover:border-primary/50 transition-colors h-full hover:scale-105 transition-transform cursor-pointer">
                                    <span className="material-symbols-outlined text-4xl text-primary">{feature.icon}</span>
                                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                                    <p className="text-white/70">{feature.desc}</p>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Role Cards Section */}
            <section className="px-4">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-16 text-center">
                        <h2 className="text-4xl font-bold md:text-5xl">The Right Tools for Everyone</h2>
                        <p className="mt-4 text-lg text-white/70">Gym-tested dashboards and portals are designed for every role in your organization.</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        {roleCards.map((role, index) => (
                            <Link
                                key={index}
                                to="/login"
                                className={`rounded-xl border border-white/10 bg-gradient-to-b ${role.gradient} p-6 flex flex-col gap-4 hover:scale-105 transition-transform cursor-pointer`}
                            >
                                <h3 className="text-2xl font-bold text-white">{role.title}</h3>
                                <p className="text-white/70 text-sm">{role.desc}</p>
                                <ul className="space-y-3 mt-4">
                                    {role.features.map((feat, i) => (
                                        <li key={i} className="flex items-center gap-3 text-white/80">
                                            <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                                            <span className="text-sm">{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="px-4 pt-10 border-t border-white/10">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-10 md:grid-cols-4">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <div className="size-6 text-primary">
                                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_6_330)">
                                            <path clipRule="evenodd" d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z" fill="currentColor" fillRule="evenodd"></path>
                                        </g>
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-white">FitPulse</span>
                            </div>
                            <p className="text-white/60 text-sm">The all-in-one solution for modern gym management.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-4">SOLUTIONS</h4>
                            <ul className="space-y-2 text-white/60 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Gyms</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Personal Trainers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Fitness Studios</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-4">COMPANY</h4>
                            <ul className="space-y-2 text-white/60 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-white mb-4">GET UPDATES AND FITNESS INDUSTRY NEWS</h4>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-2 rounded-lg bg-[#1a2e14] border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-primary"
                                />
                                <Button>→</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
