import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';

export function DashboardLayout({ role }) {
    return (
        <div className="min-h-screen bg-background-dark">
            <Sidebar role={role} />
            {/* Main content - no left padding on mobile, full padding on desktop */}
            <main className="lg:pl-64 transition-all duration-300">
                <div className="container mx-auto p-4 sm:p-6 md:p-8 pt-16 lg:pt-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
