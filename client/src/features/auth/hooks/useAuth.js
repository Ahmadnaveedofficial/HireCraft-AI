import { useContext ,useEffect} from "react";
import { AuthContext } from "../auth.context.jsx";
import {
  register,
  login,
  logout,
  getCurrentUser,
} from "../services/auth.api.js";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async ({email, password}) => {
    setLoading(true);
    try {
      const data = await login({email, password});
      setUser(data.data);
    } catch (err) {
      console.error("Login failed:", err); 
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({username, email, password}) => {
    setLoading(true);
    try {
      const data = await register({username, email, password});
      setUser(data.data);
    } catch (err) {
      console.error("Registration failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
     const data = await logout();
      setUser(null);
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setUser(null);
      setLoading(false);
    }
  };

 const getAndSetUser = async () => {
    try {
      const data = await getCurrentUser();

      if (data?.success) {
        setUser(data.data);
      } else {
        setUser(null);
      }

    } catch (error) {
      console.error(error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {

  getAndSetUser();

}, []);



  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
  };
};
