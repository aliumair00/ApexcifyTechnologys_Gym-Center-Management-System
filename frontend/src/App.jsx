import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Component } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PublicLayout } from './layouts/PublicLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { BookDemoPage } from './pages/BookDemoPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';

import { DashboardLayout } from './layouts/DashboardLayout';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { MembersListPage } from './pages/admin/MembersListPage';
import { MemberCreatePage } from './pages/admin/MemberCreatePage';
import { MemberProfilePage } from './pages/admin/MemberProfilePage';
import { MemberEditPage } from './pages/admin/MemberEditPage';
import { TrainersListPage } from './pages/admin/TrainersListPage';
import { TrainerCreatePage } from './pages/admin/TrainerCreatePage';
import { TrainerProfilePage } from './pages/admin/TrainerProfilePage';
import { TrainerEditPage } from './pages/admin/TrainerEditPage';
import { ClassSchedulesPage } from './pages/admin/ClassSchedulesPage';
import { ClassCreatePage } from './pages/admin/ClassCreatePage';
import { RevenueStatsPage } from './pages/admin/RevenueStatsPage';
import { UserManagementPage } from './pages/admin/UserManagementPage';
import { WorkoutPlansPage } from './pages/admin/WorkoutPlansPage';
import { IntegrationsPage } from './pages/admin/IntegrationsPage';
import { NotificationSettingsPage } from './pages/admin/NotificationSettingsPage';
import { SecuritySettingsPage } from './pages/admin/SecuritySettingsPage';
import { RolesPermissionsPage } from './pages/admin/RolesPermissionsPage';
import { HelpSupportPage } from './pages/admin/HelpSupportPage';
import { AnnouncementsPage } from './pages/admin/AnnouncementsPage';
import { AttendancePage } from './pages/admin/AttendancePage';

// Trainer Pages
import { TrainerDashboard } from './pages/trainer/TrainerDashboard';
import { TrainerSchedulePage } from './pages/trainer/TrainerSchedulePage';
import { TrainerClientsPage } from './pages/trainer/TrainerClientsPage';
import { TrainerWorkoutsPage } from './pages/trainer/TrainerWorkoutsPage';
import { TrainerDietsPage } from './pages/trainer/TrainerDietsPage';

// Member Pages
import { MemberDashboard } from './pages/member/MemberDashboard';
import { MemberBookClassPage } from './pages/member/MemberBookClassPage';
import { MemberPlanPage } from './pages/member/MemberPlanPage';
import { MemberCheckInPage } from './pages/member/MemberCheckInPage';
import { MemberBillingPage } from './pages/member/MemberBillingPage';

// Shared Pages
import { SettingsPage } from './pages/SettingsPage';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('ErrorBoundary', error, info);
  }
  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24 }}>
          <h1>Something went wrong.</h1>
          <p>{String(this.state.error)}</p>
          <button onClick={this.handleReset}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/book-demo" element={<BookDemoPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout role="admin" /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="members" element={<MembersListPage />} />
            <Route path="members/new" element={<MemberCreatePage />} />
            <Route path="members/:id" element={<MemberProfilePage />} />
            <Route path="members/:id/edit" element={<MemberEditPage />} />
            <Route path="trainers" element={<TrainersListPage />} />
            <Route path="trainers/new" element={<TrainerCreatePage />} />
            <Route path="trainers/:id" element={<TrainerProfilePage />} />
            <Route path="trainers/:id/edit" element={<TrainerEditPage />} />
            <Route path="classes" element={<ClassSchedulesPage />} />
            <Route path="classes/new" element={<ClassCreatePage />} />
            <Route path="revenue" element={<RevenueStatsPage />} />
            <Route path="workout-plans" element={<WorkoutPlansPage />} />
            <Route path="integrations" element={<IntegrationsPage />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="settings/users" element={<UserManagementPage />} />
            <Route path="settings/notifications" element={<NotificationSettingsPage />} />
            <Route path="settings/security" element={<SecuritySettingsPage />} />
            <Route path="settings/roles" element={<RolesPermissionsPage />} />
            <Route path="help" element={<HelpSupportPage />} />
          </Route>

          {/* Trainer Routes */}
          <Route path="/trainer" element={<ProtectedRoute allowedRoles={['trainer']}><DashboardLayout role="trainer" /></ProtectedRoute>}>
            <Route index element={<TrainerDashboard />} />
            <Route path="clients" element={<TrainerClientsPage />} />
            <Route path="schedule" element={<TrainerSchedulePage />} />
            <Route path="workouts" element={<TrainerWorkoutsPage />} />
            <Route path="diets" element={<TrainerDietsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Member Routes */}
          <Route path="/member" element={<ProtectedRoute allowedRoles={['member']}><DashboardLayout role="member" /></ProtectedRoute>}>
            <Route index element={<MemberDashboard />} />
            <Route path="book" element={<MemberBookClassPage />} />
            <Route path="plan" element={<MemberPlanPage />} />
            <Route path="check-in" element={<MemberCheckInPage />} />
            <Route path="billing" element={<MemberBillingPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
