import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';

export function PublicLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-background-dark font-display text-white">
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <footer className="border-t border-white/10 bg-black/50 py-8 text-center text-white/60">
                <p>© 2024 FitPulse, Inc. All rights reserved.</p>
            </footer>
        </div>
    );
}
