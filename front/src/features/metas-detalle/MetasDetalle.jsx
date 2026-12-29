import { useState, useMemo } from 'react';
import { Icon } from '../../components/ui/Icon';
import SubirReporteFocoop from './components/captacion/SubirReporteFocoop';
import { SubirRAD } from './components/cartera-credito/SubirRAD';
import { SubirParteSocial } from './components/socios/SubirParteSocial';
import { creditoApi } from './components/cartera-credito/api/creditoApi';
import { useQuery } from '@tanstack/react-query';
import { captacionApi } from './components/captacion/api/captacionApi';
import { sociosApi } from './components/socios/api/sociosApi';
import { recapApi } from './api/recapApi';
import { ModalRecopilatorio } from './components/ModalRecopilatorio';

    const fmtCurrency = (val) => {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
    const num = Number(val);
    const abs = Math.abs(num).toLocaleString('es-MX', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return num < 0 ? `($${abs})` : `$${abs}`;
    };

    const fmtNumber = (val) => {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
    return Number(val).toLocaleString('es-MX', {
        maximumFractionDigits: 0,
    });
    };

    const RUBRO_CONFIG = {
    'CARTERA DE CRÉDITO': {
        label: 'Cartera de Crédito',
        actualKey: 'carteraTotal',
        metaKey: 'credito',
        isCurrency: true,
        invertida: false, // Más es mejor
    },
    CAPTACIÓN: {
        label: 'Captación',
        actualKey: 'captacionTotal',
        metaKey: 'captacion',
        isCurrency: true,
        invertida: false,
    },
    SOCIOS: {
        label: 'Socios (Partes)',
        actualKey: 'partes',
        metaKey: 'socios',
        isCurrency: false,
        invertida: false,
    },
    VENCIDO: {
        label: 'Cartera Vencida',
        actualKey: 'carteraVencido',
        metaKey: 'vencido',
        isCurrency: true,
        invertida: true, // En vencido, bajar o no rebasar el tope es lo positivo
    },
    };

    const getStatus = (s, invertida = false) => {
    if (s.crec === null || s.crec === undefined) {
        return {
        key: 'proceso',
        label: 'Sin dato ant.',
        badge: 'bg-slate-50 text-slate-600 border-slate-200',
        bar: 'bg-slate-400',
        };
    }

    if (s.porCumplir === null) {
        return {
        key: 'sinDatos',
        label: 'Sin datos',
        badge: 'bg-slate-50 text-slate-500 border-slate-200',
        bar: 'bg-slate-300',
        };
    }

    if (invertida) {
        if (s.crec <= 0) {
        return {
            key: 'cumplida',
            label: 'Contención',
            badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            bar: 'bg-emerald-500',
        };
        }
        if (s.crec > s.metaMensual) {
        return {
            key: 'negativa',
            label: 'Excedió Tope',
            badge: 'bg-rose-50 text-rose-700 border-rose-200',
            bar: 'bg-rose-500',
        };
        }
        return {
        key: 'proceso',
        label: 'En Límite',
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        bar: 'bg-amber-500',
        };
    }

    if (s.crec >= s.metaMensual) {
        return {
        key: 'cumplida',
        label: 'Meta Cumplida',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        bar: 'bg-emerald-500',
        };
    }
    if (s.crec < 0) {
        return {
        key: 'negativa',
        label: 'Contracción',
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        bar: 'bg-rose-500',
        };
    }
    if (s.crec >= s.meta90) {
        return {
        key: 'proceso',
        label: 'Sobre 90%',
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        bar: 'bg-amber-500',
        };
    }
    return {
        key: 'proceso',
        label: 'En Proceso',
        badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        bar: 'bg-indigo-500',
    };
    };

    export default function MetasDetalle() {
    const [selectedGrupo, setSelectedGrupo] = useState('all');
    const [currentFilter, setCurrentFilter] = useState('all');
    const [currentSearch, setCurrentSearch] = useState('');
    const [activeSucursalId, setActiveSucursalId] = useState(null);
    const [newNoteText, setNewNoteText] = useState('');
    const [showCriterios, setShowCriterios] = useState(false);
    const [selectedRubro, setSelectedRubro] = useState('CARTERA DE CRÉDITO');
    const [showRecopilatorio, setShowRecopilatorio] = useState(false);

    const { data: creditoData } = useQuery({
        queryKey: ['credito'],
        queryFn: () => creditoApi.getCredito(),
    });

    const { data: captacionData } = useQuery({
        queryKey: ['captacion'],
        queryFn: () => captacionApi.getCaptacion(),
    });

    const { data: sociosData } = useQuery({
        queryKey: ['socios'],
        queryFn: () => sociosApi.getSocios(),
    });

    //console.log(sociosData);

    const {
        data: recapData,
        isLoading: loadingRecap,
        isError: errorRecap,
        refetch: refetchRecap,
    } = useQuery({
        queryKey: ['recap'],
        queryFn: () => recapApi.getRecap(),
    });

    //console.log(recapData);
    

    const configRubro = RUBRO_CONFIG[selectedRubro] || RUBRO_CONFIG['CARTERA DE CRÉDITO'];
    const fmtValue = configRubro.isCurrency ? fmtCurrency : fmtNumber;

    // 1. Normaliza el arreglo del backend según el KPI seleccionado
    const normalizedSucursales = useMemo(() => {
        const source = recapData?.sucursales ?? [];
        const { actualKey, metaKey } = configRubro;

        return source.map((s) => {
        const saldoActual = s[actualKey] ?? 0;
        const saldoAnterior = s.anterior?.[actualKey] ?? null;
        const crec =
            s.incremento?.[actualKey] ??
            (saldoAnterior !== null ? saldoActual - saldoAnterior : null);
        const metaMensual = s.metas?.[metaKey] ?? 0;
        const meta90 = s.metas90?.[metaKey] ?? 0;

        const porCumplir = s.porCumplir?.[metaKey] ?? null;

        return {
            id: s.sucursal,
            codigo: String(s.sucursal).padStart(2, '0'),
            grupo: String(s.grupo) === '1' ? 'grupo1' : 'grupo2',
            nombre: s?.nombre,
            saldoAnterior,
            saldoActual,
            crec,
            metaMensual,
            meta90,
            porCumplir,
            porcentaje: s.porcentaje?.[actualKey] ?? null,
            promedioDiario: s.promedioDiario?.[actualKey] ?? null,
            notas: s.notas ?? [],
            bonos: s.bonos ?? null, // <-- Agregas esta línea
        };
        });
    }, [recapData, configRubro]);

    // 2. KPIs Globales (Fijos - Vista Dirección)
    const kpis = useMemo(() => {
        const totalAnteriorCredito = (recapData?.sucursales ?? []).reduce(
        (acc, s) => acc + (s.anterior?.carteraTotal ?? 0),
        0
        );
        const totalCrecCaptacion = (recapData?.sucursales ?? []).reduce(
        (acc, s) => acc + (s.incremento?.captacionTotal ?? 0),
        0
        );
        const totalAnteriorVencido = (recapData?.sucursales ?? []).reduce(
        (acc, s) => acc + (s.anterior?.carteraVencido ?? 0),
        0
        );

        return [
        {
            title: 'CARTERA DE CRÉDITO',
            value: fmtCurrency(creditoData?.total || 0),
            //sub: `Anterior: ${fmtCurrency(totalAnteriorCredito)}`,
            icon: 'account_balance',
            color: 'text-slate-700 bg-slate-100',
        },
        {
            title: 'CAPTACIÓN',
            value: fmtCurrency(captacionData?.totalGeneral || 0),
            // sub:
            // totalCrecCaptacion >= 0
            //     ? 'Saldo neto positivo'
            //     : 'Contracción neta por sucursales',
            icon: totalCrecCaptacion >= 0 ? 'trending_up' : 'south_east',
            color:
            totalCrecCaptacion >= 0
                ? 'text-emerald-700 bg-emerald-100'
                : 'text-rose-700 bg-rose-100',
            valColor: totalCrecCaptacion >= 0 ? 'text-emerald-600' : 'text-rose-600',
        },
        {
            title: 'SOCIOS',
            value: (sociosData?.partes ?? 0).toLocaleString('en-US'),
            //sub: `Anterior: ${Math.max(0, (sociosData?.partes ?? 0) - 662).toLocaleString('en-US')}`,
            icon: 'group',
            color: 'text-indigo-700 bg-indigo-100',
        },
        {
            title: 'VENCIDO',
            value: fmtCurrency(creditoData?.vencido || 0),
            //sub: `Anterior: ${fmtCurrency(totalAnteriorVencido)}`,
            icon: 'error',
            color: 'text-amber-700 bg-amber-100',
            valColor:
            (creditoData?.vencido || 0) <= totalAnteriorVencido
                ? 'text-emerald-600'
                : 'text-rose-600',
        },
        ];
    }, [recapData, creditoData, captacionData, sociosData]);


    // 3. Filtrado y Ordenamiento de Tabla por rubro activo
    const filteredSucursales = useMemo(() => {
    return normalizedSucursales
        .filter((s) => {
        const st = getStatus(s, configRubro.invertida);
        const matchesGrupo = selectedGrupo === 'all' || s.grupo === selectedGrupo;
        const matchesFilter = currentFilter === 'all' || st.key === currentFilter;
        const matchesSearch = s.nombre
            .toLowerCase()
            .includes(currentSearch.toLowerCase());
        return matchesGrupo && matchesFilter && matchesSearch;
        })
        .sort((a, b) => {
        // 1. Mantener primero Grupo 1 y luego Grupo 2
        if (a.grupo !== b.grupo) {
            return a.grupo === 'grupo1' ? -1 : 1;
        }

        // 2. Enviar los valores null siempre al final
        const aNull = a.crec === null || a.crec === undefined;
        const bNull = b.crec === null || b.crec === undefined;
        if (aNull && bNull) return a.id - b.id;
        if (aNull) return 1;
        if (bNull) return -1;

        // 3. Ordenar según el rubro:
        if (configRubro.invertida) {
            return a.crec - b.crec;
        }
        return b.crec - a.crec;
        });
    }, [
    normalizedSucursales,
    selectedGrupo,
    currentFilter,
    currentSearch,
    configRubro.invertida,
    ]);

    // 4. Sucursal activa en el Drawer
    const activeSucursal = useMemo(
        () => normalizedSucursales.find((item) => item.id === activeSucursalId) || null,
        [normalizedSucursales, activeSucursalId]
    );

    const handleOpenDrawer = (id) => {
        setActiveSucursalId(id);
        setNewNoteText('');
    };

    const handleCloseDrawer = () => {
        setActiveSucursalId(null);
    };

    // Al guardar un reporte, refrescamos los datos desde el backend
    const handleReporteGuardado = () => {
        refetchRecap();
    };

    const grupoOptions = [
        { key: 'all', label: 'Todas' },
        { key: 'grupo1', label: 'Grupo 1' },
        { key: 'grupo2', label: 'Grupo 2' },
    ];

    const filterOptions = [
        { key: 'all', label: 'Todas' },
        { key: 'cumplida', label: 'Cumplidas' },
        { key: 'proceso', label: 'En proceso' },
        { key: 'negativa', label: 'Contracción' },
    ];

    const componentesPorRubro = {
        'CARTERA DE CRÉDITO': <SubirRAD onReporteGuardado={handleReporteGuardado} />,
        CAPTACIÓN: <SubirReporteFocoop onReporteGuardado={handleReporteGuardado} />,
        SOCIOS: <SubirParteSocial onReporteGuardado={handleReporteGuardado} />,
        VENCIDO: <SubirRAD onReporteGuardado={handleReporteGuardado} />,
    };

    //console.log(filteredSucursales);
    

    return (
        <div className="min-h-screen bg-neutral-50 text-slate-800 antialiased font-sans">
        <main className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-6 space-y-5">
            {/* Barra Superior */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-space-xs">
            <div className="space-y-space-xs max-w-3xl">
                <div className="flex items-center gap-space-xs">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/30 text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                    <Icon name="verified" className="text-[14px]" />
                    Ciclo Diciembre 2026
                </span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                Tablero de Rendimiento &amp; Cumplimiento por Sucursal
                </h1>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm">
                <button
                type="button"
                onClick={() => setShowCriterios((prev) => !prev)}
                className="flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md px-3.5 py-2 rounded-lg transition-colors shadow-sm"
                >
                <Icon name="info" className="text-[18px] text-secondary" />
                <span>Criterios del Bono</span>
                </button>

                {componentesPorRubro[selectedRubro] || null}
            </div>
            </div>

            {/* Criterios del bono */}
            {showCriterios && (
            <div className="rounded-xl bg-surface-container-lowest border border-slate-200/80 p-space-md shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
                <div className="flex items-start gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-secondary-container/40 flex items-center justify-center text-on-secondary-container shrink-0 mt-0.5">
                    <Icon name="policy" className="text-[22px]" />
                    </div>
                    <div>
                    <span className="font-label-md text-label-md text-primary font-semibold block">
                        Criterios de bono
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        Si una sucursal es líder de crecimiento de su grupo obtiene un 20% de bono y cada meta que cumpla (al 90% o más) le suma un 5% adicional, mientras que una sucursal que no sea líder de crecimiento gana un 10% por su primera meta cumplida al 90% o más y un 5% por cada meta extra cumplida, con un tope máximo de 35% de bono en total (por ejemplo, 20% por liderazgo más tres metas de 5%).
                    </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-space-md shrink-0 pl-12 md:pl-0">

                    <div className="hidden sm:block w-px h-6 bg-slate-200/80" />

                    <button
                    type="button"
                    onClick={() => setShowRecopilatorio(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary-container/40 hover:bg-secondary-container/70 text-on-secondary-container font-label-md text-label-md font-medium transition-colors cursor-pointer"
                    >
                    <Icon name="summarize" className="text-[18px]" />
                    <span>Recopilatorio</span>
                    </button>
                </div>
                </div>
            </div>
            )}

            {/* Modal de Recopilatorio */}
            {showRecopilatorio && (
            <ModalRecopilatorio setShowRecopilatorio={setShowRecopilatorio} sucursales={filteredSucursales} />
            )}

            {/* 1. KPIs Globales (Clickeables para cambiar botón y tabla) */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k) => {
                const isSelected = selectedRubro === k.title;
                return (
                <div
                    key={k.title}
                    onClick={() => setSelectedRubro(k.title)}
                    className={`bg-white p-5 rounded-xl border transition-all cursor-pointer flex items-start justify-between shadow-sm ${
                    isSelected
                        ? 'border-primary ring-1 ring-primary/20'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                >
                    <div>
                    <p className="text-xs font-medium text-slate-500">{k.title}</p>
                    <p className={`text-xl font-bold mt-1 ${k.valColor || 'text-slate-900'}`}>
                        {k.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1.5">{k.sub}</p>
                    </div>
                    <div className={`p-2.5 rounded-lg flex items-center justify-center ${k.color}`}>
                    <Icon name={k.icon} className="text-[20px] leading-none" />
                    </div>
                </div>
                );
            })}
            </section>

            {/* Selector de Grupo */}
            <div className="flex justify-end">
            <div
                role="group"
                aria-label="Filtrar por grupo de sucursales"
                className="inline-flex items-center rounded-lg bg-surface-container-high p-1 shadow-sm"
            >
                {grupoOptions.map((g) => (
                <button
                    key={g.key}
                    type="button"
                    onClick={() => setSelectedGrupo(g.key)}
                    className={`px-3 py-1.5 rounded-md font-label-md text-label-md transition-all ${
                    selectedGrupo === g.key
                        ? 'bg-surface-container-lowest text-primary font-semibold shadow-xs'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                >
                    {g.label}
                </button>
                ))}
            </div>
            </div>

            {/* 2. Tabla Operativa Dinámica por Rubro */}
            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900">
                    Detalle por Sucursal — {configRubro.label}
                    </h2>
                    {selectedGrupo !== 'all' && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200">
                        {selectedGrupo === 'grupo1' ? 'Grupo 1' : 'Grupo 2'}
                    </span>
                    )}
                </div>
                <p className="text-xs text-slate-500">
                    Haz clic en cualquier sucursal para abrir su bitácora de seguimiento y proyección.
                </p>
                </div>

                {/* Filtros rápidos */}
                <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                    <Icon
                    name="search"
                    className="text-[18px] leading-none text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                    type="text"
                    value={currentSearch}
                    onChange={(e) => setCurrentSearch(e.target.value)}
                    placeholder="Buscar sucursal..."
                    className="pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 w-48"
                    />
                </div>
                <div className="inline-flex rounded-lg bg-neutral-100 p-1 text-xs font-medium">
                    {filterOptions.map((btn) => (
                    <button
                        key={btn.key}
                        type="button"
                        onClick={() => setCurrentFilter(btn.key)}
                        className={`px-3 py-1 rounded-md transition-colors ${
                        currentFilter === btn.key
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                        {btn.label}
                    </button>
                    ))}
                </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                {loadingRecap ? (
                <div className="p-8 text-center text-sm text-slate-500">
                    Cargando datos de sucursales...
                </div>
                ) : errorRecap ? (
                <div className="p-8 text-center text-sm text-rose-600">
                    Ocurrió un error al cargar el detalle por sucursal.
                </div>
                ) : (
                <table className="w-full text-left border-collapse">
                    <thead>
                    <tr className="bg-neutral-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        <th className="py-3 px-4">Sucursal</th>
                        <th className="py-3 px-4">Grupo</th>
                        <th className="py-3 px-4 text-right">Anterior</th>
                        <th className="py-3 px-4 text-right">Actual</th>
                        <th className="py-3 px-4 text-right">CREC</th>
                        <th className="py-3 px-4 text-right">Meta Mensual</th>
                        {selectedRubro === 'VENCIDO' ? (<></>) : <th className="py-3 px-4 text-right">90%</th>}
                        <th className="py-3 px-4 text-right">Por Cumplir</th>
                        <th className="py-3 px-4 text-center">Estado</th>
                        <th className="py-3 px-4 w-40">Bono</th>
                    </tr>
                    </thead>
                    {(() => {
                    const grupo1 = filteredSucursales.filter((s) => s.grupo === 'grupo1');
                    const grupo2 = filteredSucursales.filter((s) => s.grupo !== 'grupo1');

                    const renderRow = (s) => {
                        const pct =
                        s.crec !== null && s.metaMensual > 0
                            ? (s.crec / s.metaMensual) * 100
                            : 0;
                        const barPct = Math.max(0, Math.min(pct, 100));
                        const st = getStatus(s, configRubro.invertida);

                        const crecIsPositive = configRubro.invertida
                        ? (s.crec ?? 0) <= 0
                        : (s.crec ?? 0) >= 0;

                        const bonoRubro = s.bonos?.desglose?.[configRubro.metaKey] ?? 0;
                        const esLiderEnRubro = s.bonos?.liderEn?.[configRubro.metaKey] ?? false;

                        return (
                        <tr
                            key={s.id}
                            onClick={() => handleOpenDrawer(s.id)}
                            className="hover:bg-neutral-50 transition-colors cursor-pointer"
                        >
                            <td className="py-3.5 px-4 font-semibold text-slate-900">
                            <div className="flex items-center gap-2">
                                <span>{s?.nombre}</span>
                            </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">
                            {s.grupo === 'grupo1' ? 'Grupo 1' : 'Grupo 2'}
                            </td>
                            <td className="py-3.5 px-4 text-right tabular-nums text-slate-600">
                            {s.saldoAnterior !== null ? fmtValue(s.saldoAnterior) : '—'}
                            </td>
                            <td className="py-3.5 px-4 text-right tabular-nums font-medium text-slate-800">
                            {fmtValue(s.saldoActual)}
                            </td>
                            <td
                            className={`py-3.5 px-4 text-right tabular-nums font-semibold ${
                                s.crec === null
                                ? 'text-slate-400'
                                : crecIsPositive
                                ? 'text-emerald-600'
                                : 'text-rose-600'
                            }`}
                            >
                            {s.crec !== null ? fmtValue(s.crec) : '—'}
                            </td>
                            <td className="py-3.5 px-4 text-right tabular-nums text-slate-700">
                            {fmtValue(s.metaMensual)}
                            </td>
                            {selectedRubro === 'VENCIDO' ? (<></>) : <td className="py-3.5 px-4 text-right tabular-nums text-slate-500">{fmtValue(s.meta90)}</td>}
                            <td
                            className={`py-3.5 px-4 text-right tabular-nums font-semibold ${
                                s.porCumplir === null
                                ? 'text-slate-400'
                                : (
                                    configRubro.invertida
                                        ? s.porCumplir <= 0
                                        : s.porCumplir >= 0
                                    )
                                ? 'text-emerald-600'
                                : 'text-rose-600'
                            }`}
                            >
                            {s.porCumplir !== null ? fmtValue(s.porCumplir) : '—'}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                            <span
                                className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${st.badge}`}
                            >
                                {st.label}
                            </span>
                            </td>
                                <td className="py-3.5 px-4 text-center tabular-nums">
                                    <div className="inline-flex items-center gap-1.5">
                                    <span
                                        className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                                        bonoRubro > 0
                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                            : 'bg-slate-50 text-slate-400 border-slate-200'
                                        }`}
                                    >
                                        {bonoRubro}%
                                    </span>

                                    {esLiderEnRubro && (
                                        <Icon name="crown" className="bg-amber-100" />
                                    )}
                                    </div>
                                </td>
                        </tr>
                        );
                    };

                    return (
                        <>
                        <tbody className="divide-y divide-slate-100 text-sm">
                            {grupo1.map(renderRow)}
                        </tbody>

                        {grupo1.length > 0 && grupo2.length > 0 && (
                            <tbody>
                            <tr className="bg-slate-100/80 border-y-2 border-slate-200">
                                <td
                                colSpan={10}
                                className="py-2 px-4 text-[11px] font-bold uppercase tracking-wider text-slate-600"
                                >
                                Grupo 2
                                </td>
                            </tr>
                            </tbody>
                        )}

                        <tbody className="divide-y divide-slate-100 text-sm">
                            {grupo2.map(renderRow)}
                        </tbody>

                        {filteredSucursales.length === 0 && (
                            <tbody>
                            <tr>
                                <td
                                colSpan={10}
                                className="py-8 text-center text-sm text-slate-500"
                                >
                                No se encontraron sucursales con los filtros aplicados.
                                </td>
                            </tr>
                            </tbody>
                        )}
                        </>
                    );
                    })()}
                </table>
                )}
            </div>
            </section>
        </main>

        {/* Backdrop del Drawer */}
        {activeSucursal && (
            <div
            onClick={handleCloseDrawer}
            className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs z-30 transition-opacity"
            />
        )}

        {/* Panel Lateral (Drawer) para Seguimiento de Sucursal */}
        <aside
            className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-40 transform transition-transform duration-300 flex flex-col ${
            activeSucursal ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
            {activeSucursal && (
            <>
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Ficha de Seguimiento •{' '}
                    {activeSucursal.grupo === 'grupo1' ? 'Grupo 1' : 'Grupo 2'}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                    {activeSucursal.nombre}
                    </h3>
                </div>
                <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-neutral-100 flex items-center justify-center"
                >
                    <Icon name="close" className="text-[20px] leading-none" />
                </button>
                </div>

                <div className="p-5 overflow-y-auto flex-1 space-y-6">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <div>
                        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Detalle de bonos {activeSucursal.bonos?.esLider ? '• Líder de Grupo' : ''}
                        </span>
                        <h2 className="text-lg font-bold text-slate-900">
                        {activeSucursal.bonos?.totalPorcentaje ?? 0}% total
                        </h2>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {activeSucursal.bonos?.metasCumplidas ?? 0}/4 Metas
                    </span>
                    </div>

                    <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-sm">
                    <div className="p-3 flex justify-between">
                        <span className="text-slate-500">Cartera de crédito</span>
                        <span className="font-medium">{activeSucursal.bonos?.desglose?.credito ?? 0}%</span>
                    </div>
                    <div className="p-3 flex justify-between">
                        <span className="text-slate-500">Captación</span>
                        <span className="font-medium">{activeSucursal.bonos?.desglose?.captacion ?? 0}%</span>
                    </div>
                    <div className="p-3 flex justify-between">
                        <span className="text-slate-500">Socios</span>
                        <span className="font-medium">{activeSucursal.bonos?.desglose?.socios ?? 0}%</span>
                    </div>
                    <div className="p-3 flex justify-between">
                        <span className="text-slate-500">Vencidos</span>
                        <span className="font-medium">{activeSucursal.bonos?.desglose?.vencido ?? 0}%</span>
                    </div>
                    </div>
                </div>
            </>
            )}
        </aside>
        </div>
)}