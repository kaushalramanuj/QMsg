import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Login from "./components/Login.tsx";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import SignupPage from './components/SignupPage.tsx';
import ForgotPassword from './pages/ForgotPassword.tsx';
import ResetPassword from './pages/ResetPassword.tsx';
import QuantumSecureMessaging from './components/QuantumSecureMessaging.tsx';
import { SessionProvider, useSession } from "@/context/SessionContext";
import SessionExpiredModal from "@/components/SessionExpiredModal";
import { useToast } from "@/hooks/use-toast";
import { getTokenExpiry } from "@/lib/utils";
import { useEffect, useRef } from "react";

const queryClient = new QueryClient();

function AppRoutes() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate('/login');
  };

  const handleSwitchToLogin = () => {
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={
        <SignupPage 
          onSignup={handleSignup}
          onSwitchToLogin={handleSwitchToLogin}
        />
      } />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route 
        path="/messages" 
        element={
          <ProtectedRoute>
            <QuantumSecureMessaging />
          </ProtectedRoute>
        }
      />
      <Route 
        path="/reset-password" 
        element={
          <ProtectedRoute>
            <ResetPassword />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// Global session modal component
const GlobalSessionModal: React.FC = () => {
  const { sessionExpired, setSessionExpired } = useSession();

  if (!sessionExpired) return null;

  return (
    <SessionExpiredModal
      onClose={() => {
        setSessionExpired(false);
        window.location.href = "/login";
      }}
    />
  );
};

function App() {
  const { toast } = useToast();
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Clear any previous timer
    if (warningTimeoutRef.current) {
      clearTimeout(warningTimeoutRef.current);
    }

    const token = localStorage.getItem("token");
    if (token) {
      const expiry = getTokenExpiry(token);
      if (expiry) {
        const now = Date.now();
        const fiveMinutes = 5 * 60 * 1000;
        const warningTime = expiry - fiveMinutes;
        const msUntilWarning = warningTime - now;

        if (msUntilWarning > 0) {
          warningTimeoutRef.current = setTimeout(() => {
            toast({
              title: "Session Expiring Soon",
              description: "You will be logged out in 5 minutes. Please save your work or re-login to continue.",
              variant: "destructive",
            });
          }, msUntilWarning);
        }
      }
    }

    // Cleanup on unmount
    return () => {
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
    };
  }, [toast]);
  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Router>
            {/* Render the global session modal here so it is always available */}
            <GlobalSessionModal />
            <AppRoutes />
          </Router>
        </TooltipProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}

export default App;