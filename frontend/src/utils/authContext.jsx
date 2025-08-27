import { createContext, useContext, useState } from 'react';
import axios from 'axios';
const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:4000/auth/login', { email, password });
      setUser({ ...res.data.user, token: res.data.token });
    } catch {
      alert('Login incorrecto');
    }
  };
  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, logout, setUser }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  return useContext(AuthContext);
}
