import { createContext, useEffect, useState } from 'react';
import { API_URL } from '../api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('voltora_token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('voltora_user');
    if (!saved) return null;
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  });
  const [sessionMessage, setSessionMessage] = useState('');

  const login = (userData, authToken) => {
    localStorage.setItem('voltora_token', authToken);
    localStorage.setItem('voltora_user', JSON.stringify(userData));
    setToken(authToken);
    setUser(userData);
    setSessionMessage('');
  };

  const logout = () => {
    localStorage.removeItem('voltora_token');
    localStorage.removeItem('voltora_user');
    setToken(null);
    setUser(null);
  };

  // Log the user out and ask them to log in again if the JWT is missing/expired
  const handleAuthFailure = (response, data) => {
    const message = (data && data.message ? data.message : '').toLowerCase();
    const isExpired =
      response.status === 401 ||
      (response.status === 403 && message.includes('token'));

    if (isExpired) {
      logout();
      setSessionMessage('Your session has expired. Please log in again.');
      return true;
    }

    return false;
  };

  useEffect(() => {
    if (!token) return;

    fetch(`${API_URL}/api/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          logout();
          setSessionMessage('Your session has expired. Please log in again.');
        }
      })
      .catch(() => {
        // Ignore network errors on initial check
      });
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, sessionMessage, setSessionMessage, login, logout, handleAuthFailure }}
    >
      {children}
    </AuthContext.Provider>
  );
};
