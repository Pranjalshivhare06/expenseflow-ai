import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();
import { getProfile } from "../api/authApi";
export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        localStorage.getItem("token") || null
    );

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchProfile = async () => {

            if (!token) {
                setLoading(false);
                return;
            }

            try {

                const response = await getProfile();

                setUser(response.data.user);

            } catch (err) {

                logout();

            } finally {

                setLoading(false);

            }

        };

        fetchProfile();

    }, [token]);

    const login = (token) => {

        localStorage.setItem("token", token);

        setToken(token);

    };

    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                loading
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}