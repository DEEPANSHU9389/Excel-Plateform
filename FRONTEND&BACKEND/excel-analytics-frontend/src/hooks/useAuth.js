import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Redirects unauthenticated users to the login page.
 * Returns the current user and token from Redux.
 */
const useAuth = () => {
  const { user, token } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!token) {
      // preserve the attempted path so we can redirect back after login
      navigate('/login', { state: { from: location }, replace: true });
    }
  }, [token, navigate, location]);

  return { user, token };
};

export default useAuth;
