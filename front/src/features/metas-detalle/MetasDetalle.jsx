import { useState } from 'react';
import { SubirRAD } from './components/cartera-credito/SubirRAD';
import SubirReporteFocoop from './components/captacion/SubirReporteFocoop';
import { SubirParteSocial } from './components/socios/SubirParteSocial';
import { useMetasData } from './components/metasDetalle/useMetasData';
import Encabezado from './components/metasDetalle/Encabezado';
import { KpiCards } from './components/metasDetalle/KpiCards';
import SegmentedControl from './components/metasDetalle/SegmentedControl';
import { FILTER_OPTIONS, GRUPO_OPTIONS } from './components/metasDetalle/Metas';
import { Icon } from '../../components/ui/Icon';
import TablaSucursales from './components/metasDetalle/TablaSucursales';

const SUBIR_POR_RUBRO = {
    'CARTERA DE CRÉDITO': SubirRAD,
    CAPTACIÓN: SubirReporteFocoop,
    SOCIOS: SubirParteSocial,
    VENCIDO: SubirRAD,
};

export default function MetasDetalle() {
    const [rubro, setRubro] = useState('CARTERA DE CRÉDITO');
    const [grupo, setGrupo] = useState('all');
    const [filtro, setFiltro] = useState('all');
    const [busqueda, setBusqueda] = useState('');
    const [activeSucursalId, setActiveSucursalId] = useState(null);

    const { config, kpis, sucursales, isLoading, isError, refetch } =
        useMetasData({ rubro, grupo, filtro, busqueda });

    const Subir = SUBIR_POR_RUBRO[rubro];

    return (
        <div className="min-h-screen bg-neutral-50 text-slate-800 antialiased font-sans">
            <main className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-5">
                <Encabezado sucursales={sucursales} accion={<Subir onReporteGuardado={refetch} />} />

                <KpiCards kpis={kpis} selectedRubro={rubro} setSelectedRubro={setRubro} />

                <div className="flex justify-end">
                    <SegmentedControl label="Filtrar por grupo" options={GRUPO_OPTIONS} value={grupo} onChange={setGrupo} />
                </div>

                <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Detalle por Sucursal — {config.label}</h2>
                            <p className="text-xs text-slate-500">
                                Haz clic en cualquier sucursal para abrir su bitácora de seguimiento y proyección.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <div className="relative">
                                <Icon name="search" className="text-[18px] leading-none text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="text"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                    placeholder="Buscar sucursal..."
                                    className="pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 w-48"
                                />
                            </div>
                            <SegmentedControl label="Filtrar por estado" options={FILTER_OPTIONS} value={filtro} onChange={setFiltro} />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        {isLoading ? (
                            <div className="p-8 text-center text-sm text-slate-500">Cargando datos de sucursales...</div>
                        ) : isError ? (
                            <div className="p-8 text-center text-sm text-rose-600">Ocurrió un error al cargar el detalle por sucursal.</div>
                        ) : (
                            <TablaSucursales sucursales={sucursales} config={config} onSelect={setActiveSucursalId} />
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}