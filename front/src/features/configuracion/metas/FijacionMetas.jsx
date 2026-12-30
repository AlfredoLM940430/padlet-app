import { useEffect, useState } from "react";
import { Icon } from "../../../components/ui/Icon"
import { ModalSucursal } from "./components/ModalSucursal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { configApi } from "../api/configApi";

const emptySucursalForm = {
    nombre: '',
    activa: true,
    credito: '',
    captacion: '',
    socios: '',
    vencido: '',
    grupo: '2',
};

export const FijacionMetas = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newSucursal, setNewSucursal] = useState(emptySucursalForm);
    const [formError, setFormError] = useState('');
    const [sucursales, setSucursales] = useState([]);
    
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
        metasAnuales({sucursales})
        //notificación toast
    };

    const handleSucursalChange = (id, field, value) => {
        setSucursales((prev) =>
        prev.map((suc) => (suc.id === id ? { ...suc, [field]: value } : suc))
        );
    };

    const handleToggleSucursal = (id) => {
        setSucursales((prev) =>
        prev.map((suc) => (suc.id === id ? { ...suc, activa: !suc.activa } : suc))
        );
    };

    const handleOpenModal = () => {
        setNewSucursal(emptySucursalForm);
        setFormError('');
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setFormError('');
    };

    const handleCreateSucursal = (e) => {
        e.preventDefault();
        const nombreTrim = newSucursal.nombre.trim();

        if (!nombreTrim) {
            setFormError('Escribe el nombre de la sucursal.');
            return;
        }

        const uniqueId = `${sucursales.length+1}`;

        const creada = {
            id: uniqueId,
            nombre: nombreTrim,
            activa: Boolean(newSucursal.activa),
            credito: newSucursal.credito || '0',
            captacion: newSucursal.captacion || '0',
            socios: newSucursal.socios || '0',
            vencido: newSucursal.vencido || '0',
            grupo: newSucursal.grupo || '2',
        };

        setSucursales((prev) => [...prev, creada]);
        handleCloseModal();
    };
    
    return (
        <>
        <div>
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
            {/* Cabecera de la tarjeta */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">
                        Fijación de Metas y Reglas de Bono
                    </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-500">Ejercicio:</span>
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-800">
                            2027
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={handleOpenModal}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
                    >
                        <Icon name="add_business" className="text-[18px]" />
                        Agregar sucursal
                    </button>
                </div>
            </div>

            {/* Grid de Sucursales */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {sucursales.map((sucursal) => (
                    <div
                        key={sucursal.id}
                        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                    <div className="mb-4 flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                            <Icon
                                name="account_balance"
                                className="shrink-0 text-[18px] text-slate-700"
                            />
                            <h4 className="truncate text-sm font-semibold text-slate-900">
                                {sucursal.nombre}
                            </h4>
                        </div>

                        <button
                            type="button"
                            onClick={() => handleToggleSucursal(sucursal.id)}
                            title="Cambiar estado de la sucursal"
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                            sucursal.activa
                            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200/70'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                        }`}
                        >
                            {sucursal.activa ? 'Activa' : 'Inactiva'}
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-500">
                                Meta de cartera de crédito ($ MXN)
                            </label>
                            <input
                                type="number"
                                value={sucursal.credito}
                                onChange={(e) =>
                                    handleSucursalChange(sucursal.id, 'credito', e.target.value)
                                }
                                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-500">
                                Meta de captación ($ MXN)
                            </label>
                            <input
                                type="number"
                                value={sucursal.captacion}
                                onChange={(e) =>
                                    handleSucursalChange(sucursal.id, 'captacion', e.target.value)
                                }
                                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-500">
                                Meta de socios
                            </label>
                            <input
                                type="number"
                                value={sucursal.socios}
                                onChange={(e) =>
                                    handleSucursalChange(sucursal.id, 'socios', e.target.value)
                                }
                                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-slate-500">
                                Cartera vencida
                            </label>
                            <input
                                type="number"
                                value={sucursal.vencido}
                                onChange={(e) =>
                                    handleSucursalChange(sucursal.id, 'vencido', e.target.value)
                                }
                                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                            />
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
        {/* Modal: Agregar y configurar sucursal */}
        {isModalOpen && (
            <ModalSucursal 
                sucursales={sucursales}
                handleCloseModal={handleCloseModal} 
                handleCreateSucursal={handleCreateSucursal} 
                newSucursal={newSucursal}
                setNewSucursal={setNewSucursal}
                formError={formError}
                setFormError={setFormError}
            />
        )}
    </>
)}