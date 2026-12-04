import { useCallback, useEffect, useState } from "react";
import padletApi from "../../lib/padletApi";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }

        let cancelled = false;
        padletApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        padletApi.get('/auth/me')
            .then(res => {
                if (!cancelled && res.data.ok) setUser(res.data.data);
            })
            .catch(() => {
                localStorage.removeItem('token');
                delete padletApi.defaults.headers.common['Authorization'];
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => { cancelled = true; };
    }, []);

    const login = useCallback(async (email, password) => {
        const res = await padletApi.post('/auth/login', { email, password });
        if (res.data.ok) {
            const { token } = res.data;
            localStorage.setItem('token', token);
            padletApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            setUser(res.data.userData);
            return { ok: true };
        }
        return { ok: false, message: res.data.message };
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        delete padletApi.defaults.headers.common['Authorization'];
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}