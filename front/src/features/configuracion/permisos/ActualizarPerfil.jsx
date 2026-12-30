import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { usersApi } from './api/UsersApi';

const inputClass =
    'mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200';
const botonClass =
    'rounded-lg bg-[#142130] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1e3147] disabled:opacity-50';
const VACIO = { currentPassword: '', newPassword: '', confirmar: '' };

function Campo({ label, ...props }) {
    return (
        <label className="block text-xs font-medium text-slate-700">
            {label}
            <input className={inputClass} {...props} />
        </label>
    );
}

function Mensaje({ mutation, exito }) {
    if (mutation.isError) {
        return <p role="alert" className="text-sm text-red-600">{mutation.error.response?.data?.message || 'No se pudo guardar.'}</p>;
    }
    return mutation.isSuccess ? <p role="status" className="text-sm text-emerald-700">{exito}</p> : null;
}

export function ActualizarPerfil({ usuario }) {
    console.log(usuario);
    
    const [claves, setClaves] = useState(VACIO);
    const [aviso, setAviso] = useState('');

    const perfil = useMutation({ mutationFn: (data) => usersApi.updateProfile(data) });
    const password = useMutation({
        mutationFn: (data) => usersApi.changePassword(data),
        onSuccess: () => setClaves(VACIO),
    });

    const cambiarClave = (e) => {
        setClaves({ ...claves, [e.target.name]: e.target.value });
        setAviso('');
        password.reset();
    };

    const guardarPassword = (e) => {
        e.preventDefault();
        if (claves.newPassword !== claves.confirmar) {
            setAviso('Las contraseñas no coinciden.');
            return;
        }
        password.mutate({ currentPassword: claves.currentPassword, newPassword: claves.newPassword });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-lg font-bold text-slate-900">Actualiza tu información</h2>
                <p className="mt-1 text-sm text-slate-500">Revisa tus datos y protege tu cuenta.</p>
            </div>

            {/* Resumen: datos que solo cambia un administrador */}
            <div className="flex flex-wrap items-center gap-4 rounded-xl bg-slate-50 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#142130] text-sm font-semibold text-white">
                    {(usuario.firstName ?? '?').charAt(0).toUpperCase()}
                </div>
                <div className="mr-auto">
                    <p className="text-sm font-semibold text-slate-900">{`${usuario.firstName} ${usuario.lastName}`}</p>
                    <p className="text-xs text-slate-500">{usuario.branch} · {usuario.area}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                    {usuario.userLevel}
                </span>
            </div>

            <div className="grid gap-6">
                <form onSubmit={guardarPassword} className="space-y-3 rounded-xl border border-slate-200 p-5">
                    <h3 className="text-sm font-semibold text-slate-900">Cambiar contraseña</h3>
                    <Campo label="Contraseña actual" name="currentPassword" type="password" autoComplete="current-password" required value={claves.currentPassword} onChange={cambiarClave} />
                    <Campo label="Nueva contraseña" name="newPassword" type="password" autoComplete="new-password" required minLength={8} value={claves.newPassword} onChange={cambiarClave} />
                    <Campo label="Confirmar contraseña" name="confirmar" type="password" autoComplete="new-password" required value={claves.confirmar} onChange={cambiarClave} />
                    {aviso && <p role="alert" className="text-sm text-red-600">{aviso}</p>}
                    <Mensaje mutation={password} exito="Contraseña actualizada." />
                    <button type="submit" disabled={password.isPending} className={botonClass}>Cambiar contraseña</button>
                </form>
            </div>
        </div>
    );
}