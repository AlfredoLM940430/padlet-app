import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from './api/UsersApi';

const CAMPOS = [
    { name: 'userLevel', label: 'Nivel de usuario', type: 'text' },
    { name: 'email', label: 'Correo', type: 'email' },
    { name: 'branch', label: 'Sucursal', type: 'text' },
    { name: 'area', label: 'Área', type: 'text' },
];

const inputClass =
    'mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200';

export function EditarUsuarioModal({ usuario, onClose }) {
    const dialogRef = useRef(null);
    const queryClient = useQueryClient();

    const [inicial] = useState(() => ({
        userLevel: String(usuario.userLevel ?? usuario.rol ?? ''),
        email: usuario.email ?? usuario.correo ?? '',
        branch: usuario.branch ?? '',
        area: usuario.area ?? '',
    }));
    const [form, setForm] = useState({ ...inicial, password: '', confirmar: '' });
    const [aviso, setAviso] = useState('');

    useEffect(() => {
        if (!dialogRef.current.open) dialogRef.current.showModal();
    }, []);

    const mutation = useMutation({
        mutationFn: (cambios) => usersApi.updateInfoUsers(usuario.id, cambios),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['users'] });
            onClose();
        },
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setAviso('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.password !== form.confirmar) {
            setAviso('Las contraseñas no coinciden.');
            return;
        }

        const cambios = {};
        CAMPOS.forEach(({ name }) => {
            if (form[name] !== inicial[name]) cambios[name] = form[name].trim();
        });
        if (form.password) cambios.password = form.password;

        if (Object.keys(cambios).length === 0) {
            onClose();
            return;
        }
        mutation.mutate(cambios);
    };

    return (
        <dialog
            ref={dialogRef}
            onCancel={(e) => {
                e.preventDefault();
                if (!mutation.isPending) onClose();
            }}
            aria-labelledby="titulo-editar-usuario"
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 shadow-xl backdrop:bg-slate-900/40"
        >
            <h2 id="titulo-editar-usuario" className="text-base font-semibold text-slate-900">
                Editar usuario
            </h2>
            <p className="text-sm text-slate-500">{usuario.nombre}</p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                {CAMPOS.map(({ name, label, type }) => (
                    <label key={name} className="block text-xs font-medium text-slate-700">
                        {label}
                        <input name={name} type={type} value={form[name]} onChange={handleChange} className={inputClass} />
                    </label>
                ))}

                <fieldset className="space-y-3 border-t border-slate-100 pt-3">
                    <legend className="text-xs text-slate-500">Déjalo vacío para conservar la contraseña actual</legend>
                    {[
                        ['password', 'Nueva contraseña'],
                        ['confirmar', 'Confirmar contraseña'],
                    ].map(([name, label]) => (
                        <label key={name} className="block text-xs font-medium text-slate-700">
                            {label}
                            <input
                                name={name}
                                type="password"
                                autoComplete="new-password"
                                minLength={8}
                                value={form[name]}
                                onChange={handleChange}
                                className={inputClass}
                            />
                        </label>
                    ))}
                </fieldset>

                {(aviso || mutation.isError) && (
                    <p role="alert" className="text-sm text-red-600">
                        {aviso || mutation.error.response?.data?.message || 'No se pudieron guardar los cambios.'}
                    </p>
                )}

                <div className="flex justify-end gap-2 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={mutation.isPending}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={mutation.isPending}
                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
                    >
                        {mutation.isPending ? 'Guardando...' : 'Guardar cambios'}
                    </button>
                </div>
            </form>
        </dialog>
    );
}