import { Navigate } from 'react-router-dom';
import { ReactNode, useEffect } from 'react';
import SessionExpiredModal from './SessionExpiredModal';
import { useSession } from '@/context/SessionContext';

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
}

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { sessionExpired, setSessionExpired } = useSession();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && isTokenExpired(token)) {
      setSessionExpired(true);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, [setSessionExpired]);

  if (sessionExpired) {
    return (
      <SessionExpiredModal
        onClose={() => {
          setSessionExpired(false);
          window.location.href = "/login";
        }}
      />
    );
  }

  const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) return false;
    try {
      const user = JSON.parse(userData);
      if (isTokenExpired(token)) return false;
      return user.access_token === token;
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return false;
    }
  };

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;