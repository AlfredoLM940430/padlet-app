import { useState } from "react";
import { useAuth } from "../../app/hooks/useAuth";
import { useNavigate } from "react-router";

export default function Login() {
const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            const result = await login(email, password);
            if (result.ok) {
                navigate('/avisos', { replace: true });
            } else {
                setError(result.message || 'Credenciales incorrectas');
            }
        } catch (err) {
            console.log(err);
            setError('Error al iniciar sesión, intenta de nuevo');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-100 via-stone-50 to-stone-200/70 px-4 py-8">
            <div className="w-full max-w-md bg-white/90 backdrop-blur-sm border border-stone-200/80 shadow-xl shadow-stone-900/5 rounded-2xl p-8">
                {/* Encabezado con Logo */}
                <div className="flex flex-col items-center text-center mb-3">
                    <h1 className="text-2xl font-bold tracking-tight text-stone-900 mb-4">
                        Tablón Digital
                    </h1>
                    <div className="w-44 h-16 rounded-2xl bg-stone-50 border border-stone-200/80 shadow-sm flex items-center justify-center p-2 mb-2">
                        <img
                            src="/logo-caja-pio.png"
                            alt="Logo Tablón Digital Pío"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* Alerta de Error */}
                {error && (
                    <div
                        role="alert"
                        className="mb-5 flex items-start gap-2.5 text-sm text-red-700 bg-red-50 border border-red-200/80 rounded-xl px-3.5 py-2.5"
                    >
                        <svg
                            className="w-4 h-4 mt-0.5 shrink-0 text-red-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                            />
                        </svg>
                        <span>{error}</span>
                    </div>
                )}

                {/* Formulario */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-stone-700 mb-1.5"
                        >
                            Correo electrónico
                        </label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="correo@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-stone-50/70 border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/15 focus:border-stone-500"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-stone-700 mb-1.5"
                        >
                            Contraseña
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-stone-50/70 border border-stone-300 rounded-xl pl-3.5 pr-10 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/15 focus:border-stone-500"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 transition cursor-pointer"
                            >
                                {showPassword ? (
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full mt-2 bg-stone-900 hover:bg-stone-800 active:scale-[0.99] text-white rounded-xl py-2.5 text-sm font-semibold shadow-sm transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                        {submitting ? (
                            <>
                                <svg
                                    className="w-4 h-4 animate-spin text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    />
                                </svg>
                                <span>Entrando...</span>
                            </>
                        ) : (
                            'Entrar'
                        )}
                    </button>
                </form>

                {/* Pie de tarjeta */}
                <div className="mt-6 pt-5 border-t border-stone-100 text-center">
                    <p className="text-sm text-stone-500">
                        ¿No tienes cuenta?{' '}
                        <button
                            type="button"
                            onClick={() => navigate('/registro')}
                            className="text-stone-900 font-semibold hover:underline cursor-pointer"
                        >
                            Regístrate
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}