import { useEffect, useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { FijacionMetas } from './metas/FijacionMetas';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { configApi } from './api/configApi';
import { BuscadorUsuarios } from './permisos/BuscadorUsuarios';

export default function Configuracion() {
    const [activeTab, setActiveTab] = useState('metas');
    const [sucursales, setSucursales] = useState([]);
    const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
    
    const qc = useQueryClient();
    const { mutate: metasAnuales } = useMutation({
        mutationFn: configApi.createAnualMetas,
        onSuccess: (data) => {
            console.log(data);
            qc.invalidateQueries({ queryKey: ["annual-goals"] });
        },
        onError: (error) => {
            console.error('Error al guardar el aviso:', error);
        },
    });

    const {
        data: annualData,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['annual-goals'],
        queryFn: () => configApi.getAnualMetas(),
    });

    useEffect(() => {
        if (annualData?.sucursales) {
            setSucursales(annualData.sucursales);
        }
    }, [annualData]);
    

    const handleDescartar = () => {
        //setSucursales(initialSucursales);
    };

    const handleGuardar = () => {
        console.log('Guardando configuración:', { sucursales });
        console.log(sucursales);
        //return;
        metasAnuales({sucursales})
        // Aquí conectas tu petición a la API o notificación toast
    };

    const tabs = [
        { id: 'permisos', label: 'Permisos y Roles', icon: 'admin_panel_settings' },
        { id: 'metas', label: 'Fijación de Metas', icon: 'track_changes' },
        // { id: 'preferencias', label: 'Preferencias del Tablón', icon: 'tune' },
        // { id: 'notificaciones', label: 'Notificaciones', icon: 'notifications' },
    ];

    return (
        <main className="min-h-screen bg-[#f8f9fb] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Encabezado de la sección */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Configuración & Administración
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                        Gestiona permisos de acceso por rol, metas trimestrales de sucursales y reglas operativas del tablón.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                        type="button"
                        onClick={handleDescartar}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                        >
                        Descartar
                        </button>
                        <button
                        type="button"
                        onClick={handleGuardar}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#142130] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1e3147]"
                        >
                        <Icon name="check" className="text-[18px]" />
                        Guardar Cambios
                        </button>
                    </div>
                </div>

                {/* Layout principal: Sidebar izquierdo + Panel derecho */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    {/* Menú lateral */}
                    <aside className="w-full shrink-0 space-y-6 lg:w-64">
                        <nav className="space-y-1">
                        {tabs.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                                    isActive
                                        ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/70'
                                        : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                                    }`}
                                >
                                    <Icon
                                    name={tab.icon}
                                    className={`text-[20px] ${
                                        isActive ? 'text-slate-900' : 'text-slate-400'
                                    }`}
                                    />
                                    {tab.label}
                                </button>
                            );
                        })}
                        </nav>

                        {/* Tarjeta de Control de auditoría */}
                        <div className="rounded-xl border border-amber-200/80 bg-[#fff8ed] p-4">
                            <div className="flex items-start gap-2.5">
                                <Icon
                                name="info"
                                className="mt-0.5 shrink-0 text-[18px] text-amber-700"
                                />
                                <div>
                                <h3 className="text-xs font-semibold text-amber-900">
                                    Control de auditoría
                                </h3>
                                <p className="mt-1 text-xs leading-relaxed text-amber-800/90">
                                    Los cambios en permisos y metas quedan registrados automáticamente en la bitácora de Dirección General.
                                </p>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Contenido principal */}
                    <section className="flex-1 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                        {activeTab === 'metas' && (
                            <FijacionMetas sucursales={sucursales} setSucursales={setSucursales}/>
                        )}

                        {/* Vistas placeholder para las otras pestañas */}
                        {activeTab === 'permisos' && (
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">Permisos y Roles</h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Administra qué módulos y acciones puede realizar cada perfil de usuario.
                                </p>

                                <BuscadorUsuarios onSelectUsuario={setUsuarioSeleccionado} />

                                {usuarioSeleccionado && (
                                    <div className="mt-4 rounded-xl border border-slate-200 p-4">
                                        <p className="text-sm font-medium text-slate-900">
                                            Permisos de {usuarioSeleccionado.nombre}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Rol actual: {usuarioSeleccionado.rol}
                                        </p>
                                        {/* Aquí van los permisos */}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'preferencias' && (
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Preferencias del Tablón</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Personaliza la apariencia, reglas de publicación y visualización general.
                            </p>
                        </div>
                        )}

                        {activeTab === 'notificaciones' && (
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Notificaciones</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Configura las alertas automáticas por correo y dentro del sistema.
                            </p>
                        </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
)}