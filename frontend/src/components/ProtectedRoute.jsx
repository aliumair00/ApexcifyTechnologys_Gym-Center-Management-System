import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export function ProtectedRoute({ children, allowedRoles = [] }) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        // Redirect to appropriate dashboard based on role
        const dashboardMap = {
            admin: '/admin',
            trainer: '/trainer',
            member: '/member'
        };
        return <Navigate to={dashboardMap[user.role] || '/'} replace />;
    }

    return children;
}
