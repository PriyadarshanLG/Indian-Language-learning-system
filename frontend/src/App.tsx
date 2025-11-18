import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import LanguageSelection from './pages/LanguageSelection';
import ModuleOverview from './pages/ModuleOverview';
import ScriptLearning from './pages/modules/ScriptLearning';
import SentenceBuilding from './pages/modules/SentenceBuilding';
import GrammarFundamentals from './pages/modules/GrammarFundamentals';
import ReviewPractice from './pages/modules/ReviewPractice';
import Profile from './pages/Profile';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/languages"
          element={
            <ProtectedRoute>
              <LanguageSelection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/language/:languageId"
          element={
            <ProtectedRoute>
              <ModuleOverview />
            </ProtectedRoute>
          }
        />
        <Route
          path="/language/:languageId/module/1"
          element={
            <ProtectedRoute>
              <ScriptLearning />
            </ProtectedRoute>
          }
        />
        <Route
          path="/language/:languageId/module/2"
          element={
            <ProtectedRoute>
              <SentenceBuilding />
            </ProtectedRoute>
          }
        />
        <Route
          path="/language/:languageId/module/3"
          element={
            <ProtectedRoute>
              <GrammarFundamentals />
            </ProtectedRoute>
          }
        />
        <Route
          path="/language/:languageId/module/4"
          element={
            <ProtectedRoute>
              <ReviewPractice />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
