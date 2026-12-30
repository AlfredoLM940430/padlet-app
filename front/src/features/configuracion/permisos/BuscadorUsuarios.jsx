import { useState, useMemo, useEffect } from 'react';
import { usersApi } from './api/UsersApi';
import { useQuery } from '@tanstack/react-query';
import { EditarUsuarioModal } from './EditarUsuarioModal';

export function BuscadorUsuarios({ onSelectUsuario }) {
    const [usuarioEditando, setUsuarioEditando] = useState(null);
    const [busqueda, setBusqueda] = useState('');
    const [termino, setTermino] = useState('');

    // Espera 400 ms desde la última tecla antes de buscar
    useEffect(() => {
        const id = setTimeout(() => setTermino(busqueda.trim()), 400);
        return () => clearTimeout(id);
    }, [busqueda]);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users', termino],
        queryFn: ({ signal }) => usersApi.getUsers({ user: termino, signal }),
        enabled: termino.length > 0,
        retry: false, // no reintenta si responde 404
    });

    const usuarios = Array.isArray(data) ? data : data ? [data] : [];

    const obtenerIniciales = (nombre = '') =>
        nombre
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((n) => n.charAt(0))
            .join('')
            .toUpperCase();

    const renderResultados = () => {
        if (!termino) {
            return <p className="py-8 text-center text-sm text-slate-500">Escribe para buscar un usuario</p>;
        }
        if (isLoading) {
            return <p className="py-8 text-center text-sm text-slate-500">Buscando...</p>;
        }
        if (isError && error.response?.status !== 404) {
            return <p className="py-8 text-center text-sm text-red-600">No se pudo buscar.</p>;
        }
        if (usuarios.length === 0) {
            return (
                <div className="py-8 text-center">
                    <p className="text-sm font-medium text-slate-700">No se encontraron usuarios</p>
                    <p className="mt-1 text-xs text-slate-500">Intenta con otro nombre o correo.</p>
                </div>
            );
        }

        return usuarios.map((usuario) => (
            <div
                key={usuario.id}
                className="flex items-center justify-between gap-4 p-3.5 transition hover:bg-slate-50/80"
            >
                <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                        {obtenerIniciales(usuario.nombre)}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">{usuario.nombre}</p>
                        <p className="truncate text-xs text-slate-500">{usuario.correo}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        {usuario.rol}
                    </span>
                    <button
                        type="button"
                        onClick={() => setUsuarioEditando(usuario)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                    >
                        Editar
                    </button>
                    {/* {onSelectUsuario && (
                        <button
                            type="button"
                            onClick={() => onSelectUsuario(usuario)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                        >
                            Editar
                        </button>
                    )} */}
                </div>
            </div>
        ));
    };

    console.log(usuarios);

    return (
        <div className="mt-6 space-y-4">
            {/* Input de búsqueda */}
            <div className="relative">
                <svg
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                    />
                </svg>

                <input
                    type="text"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Buscar por nombre o correo..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 transition focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                />

                {busqueda && (
                    <button
                        type="button"
                        onClick={() => {
                            setBusqueda('');
                            setTermino('');
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        aria-label="Limpiar búsqueda"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Lista de resultados */}
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200/80 bg-white">
                {renderResultados()}
            </div>

            {usuarioEditando && (
                <EditarUsuarioModal
                    key={usuarioEditando.id}
                    usuario={usuarioEditando}
                    onClose={() => setUsuarioEditando(null)}
                />
            )}
        </div>
    );
}