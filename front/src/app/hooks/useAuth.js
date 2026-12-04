// useAuth.js
import { useContext } from 'react';
import { AuthContext } from '../auth/AuthContext';

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('Error en componentes auth');
    return ctx;
}