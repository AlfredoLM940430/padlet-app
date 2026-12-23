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

const INITIAL_DATA = [
  {
    id: 1,
    grupo: 'grupo1',
    nombre: 'Sucursal Matriz',
    saldoAnterior: 124032739.01,
    saldoActual: 126583517.2,
    crec: 2550778.19,
    metaMensual: 2255304.49,
    meta90: 2029774.04,
    porCumplir: 521004.15,
    notas: [
      {
        fecha: '14/12/2026',
        autor: 'Dirección',
        texto: 'Superó la meta mensual en la primera quincena. Mantener ritmo para cierre de año.',
      },
    ],
  },
  {
    id: 2,
    grupo: 'grupo1',
    nombre: 'Sucursal Tlaltenango',
    saldoAnterior: 115686748.41,
    saldoActual: 116793173.22,
    crec: 1106424.81,
    metaMensual: 1448530.68,
    meta90: 1303677.62,
    porCumplir: -197252.81,
    notas: [
      {
        fecha: '13/12/2026',
        autor: 'Operaciones',
        texto: 'A solo $197k del umbral del 90%. Tiene 4 créditos comerciales en comité.',
      },
    ],
  },
  {
    id: 3,
    grupo: 'grupo1',
    nombre: 'Sucursal Huejucar',
    saldoAnterior: 281992750.68,
    saldoActual: 282862166.99,
    crec: 869416.31,
    metaMensual: 2520000.0,
    meta90: 2268000.0,
    porCumplir: -1398583.69,
    notas: [
      {
        fecha: '12/12/2026',
        autor: 'Gerencia Regional',
        texto: 'Colocación lenta en primera quincena; se programó campaña de renovación.',
      },
    ],
  },
  {
    id: 4,
    grupo: 'grupo2',
    nombre: 'Sucursal Huejuquilla',
    saldoAnterior: 112182178.65,
    saldoActual: 112707658.59,
    crec: 525479.94,
    metaMensual: 840165.13,
    meta90: 756148.61,
    porCumplir: -230668.67,
    notas: [],
  },
  {
    id: 5,
    grupo: 'grupo2',
    nombre: 'Sucursal Teul',
    saldoAnterior: 90198993.4,
    saldoActual: 90627936.65,
    crec: 428943.25,
    metaMensual: 293999.01,
    meta90: 264599.11,
    porCumplir: 164344.14,
    notas: [
      {
        fecha: '14/12/2026',
        autor: 'Dirección',
        texto: 'Cumplimiento del 145.9% sobre la meta mensual.',
      },
    ],
  },
  {
    id: 6,
    grupo: 'grupo2',
    nombre: 'Sucursal Tesistan',
    saldoAnterior: 484208256.24,
    saldoActual: 483112447.11,
    crec: -1095809.13,
    metaMensual: 2400873.92,
    meta90: 2160786.52,
    porCumplir: -3256595.65,
    notas: [
      {
        fecha: '14/12/2026',
        autor: 'Dirección',
        texto: 'Alerta: liquidaciones anticipadas superaron la colocación. Revisión urgente.',
      },
    ],
  },
  {
    id: 7,
    grupo: 'grupo2',
    nombre: 'Sucursal Pabellon de Arteaga',
    saldoAnterior: 118218162.61,
    saldoActual: 116172894.9,
    crec: -2045267.71,
    metaMensual: 688254.0,
    meta90: 619428.6,
    porCumplir: -2664696.31,
    notas: [
      {
        fecha: '14/12/2026',
        autor: 'Dirección',
        texto: 'Contracción de -$2.04M. Se requiere plan de contención de prepagos.',
      },
    ],
  },
];

const LEGEND_RULES = [
  { label: 'Meta ≥ 100%', dot: 'bg-emerald-500' },
  { label: 'Umbral ≥ 90%', dot: 'bg-amber-500' },
  { label: 'Contracción', dot: 'bg-rose-500' },
];

const fmtCurrency = (val) => {
  const abs = Math.abs(val).toLocaleString('es-MX', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return val < 0 ? `($${abs})` : `$${abs}`;
};

const getStatus = (s) => {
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


//$1,326,519,829.00
export default function MetasDetalle({ data = INITIAL_DATA }) {
  const [sucursales, setSucursales] = useState(data);
  const [selectedGrupo, setSelectedGrupo] = useState('all');
  const [currentFilter, setCurrentFilter] = useState('all');
  const [currentSearch, setCurrentSearch] = useState('');
  const [activeSucursalId, setActiveSucursalId] = useState(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [showCriterios, setShowCriterios] = useState(false);
  const [selectedRubro, setSelectedRubro] = useState('CARTERA DE CRÉDITO');
  const [showRecopilatorio, setShowRecopilatorio] = useState(false);


  const {
      data: creditoData,
      isLoading,
      isError,
  } = useQuery({
      queryKey: ["credito"],
      queryFn: () => creditoApi.getCredito(),
  });

  const {
      data: captacionData,
      isLoading: loadingCaptacion,
      isError: errorCaptacion,
  } = useQuery({
      queryKey: ["captacion"],
      queryFn: () => captacionApi.getCaptacion(),
  });

  const {
      data: sociosData,
      isLoading: loadingSocios,
      isError: errorSocios,
  } = useQuery({
      queryKey: ["socios"],
      queryFn: () => sociosApi.getSocios(),
  });

  const {
      data: recapData,
      isLoading: loadingRecap,
      isError: errorRecap,
  } = useQuery({
      queryKey: ["recap"],
      queryFn: () => recapApi.getRecap(),
  });

  console.log(recapData?.sucursales);
  
  const kpis = useMemo(() => {
    const totalAnterior = sucursales.reduce((acc, s) => acc + s.saldoAnterior, 0);
    const totalActual = sucursales.reduce((acc, s) => acc + s.saldoActual, 0);
    const totalCrec = sucursales.reduce((acc, s) => acc + s.crec, 0);
    const totalMeta = sucursales.reduce((acc, s) => acc + s.metaMensual, 0);
    const totalPorCumplir90 = sucursales.reduce((acc, s) => acc + s.porCumplir, 0);
    const cumplidas = sucursales.filter((s) => s.crec >= s.metaMensual).length;
    const pctGlobal = totalMeta > 0 ? ((totalCrec / totalMeta) * 100).toFixed(1) : '0.0';

    return [
      {
        title: 'CARTERA DE CRÉDITO',
        value: fmtCurrency(creditoData?.total || 0),
        sub: `Anterior: ${fmtCurrency(totalAnterior)}`,
        icon: 'account_balance',
        color: 'text-slate-700 bg-slate-100',
      },
      {
        title: 'CAPTACIÓN',
        value: fmtCurrency(captacionData?.totalGeneral || 0),
        sub: totalCrec >= 0 ? 'Saldo neto positivo' : 'Contracción neta por sucursales',
        icon: totalCrec >= 0 ? 'trending_up' : 'south_east',
        color: totalCrec >= 0 ? 'text-emerald-700 bg-emerald-100' : 'text-rose-700 bg-rose-100',
        valColor: totalCrec >= 0 ? 'text-emerald-600' : 'text-rose-600',
      },
      {
        title: 'SOCIOS',
        value: (sociosData?.partes ?? 0).toLocaleString('en-US'),
        sub: `Anterior: ${Math.max(0, (sociosData?.partes ?? 0) - 662).toLocaleString('en-US')}`,
        icon: 'group',
        color: 'text-indigo-700 bg-indigo-100',
      },
      {
        title: 'VENCIDO',
        value: fmtCurrency(creditoData?.vencido || 0),
        sub: `Anterior: ${fmtCurrency(creditoData?.vencido - 10000000 || 0)}`,
        icon: 'error',
        color: 'text-amber-700 bg-amber-100',
        valColor: totalPorCumplir90 >= 0 ? 'text-emerald-600' : 'text-rose-600',
      },
    ];
  }, [sucursales, creditoData, captacionData, sociosData]);

  // 2. Filtrado de Tabla (Grupo + Estado + Búsqueda)
  const filteredSucursales = useMemo(() => {
    return sucursales.filter((s) => {
      const st = getStatus(s);
      const matchesGrupo = selectedGrupo === 'all' || s.grupo === selectedGrupo;
      const matchesFilter = currentFilter === 'all' || st.key === currentFilter;
      const matchesSearch = s.nombre.toLowerCase().includes(currentSearch.toLowerCase());
      return matchesGrupo && matchesFilter && matchesSearch;
    });
  }, [sucursales, selectedGrupo, currentFilter, currentSearch]);

  // 3. Sucursal activa en el Drawer
  const activeSucursal = useMemo(
    () => sucursales.find((item) => item.id === activeSucursalId) || null,
    [sucursales, activeSucursalId]
  );

  const handleOpenDrawer = (id) => {
    setActiveSucursalId(id);
    setNewNoteText('');
  };

  const handleCloseDrawer = () => {
    setActiveSucursalId(null);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    const text = newNoteText.trim();
    if (!text || !activeSucursalId) return;

    const today = new Date().toLocaleDateString('es-MX', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    setSucursales((prev) =>
      prev.map((s) =>
        s.id === activeSucursalId
          ? {
              ...s,
              notas: [{ fecha: today, autor: 'Dirección', texto: text }, ...s.notas],
            }
          : s
      )
    );
    setNewNoteText('');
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

  // Dentro de MetasDetalle:
  const handleReporteGuardado = ({ fechaReporte, registros }) => {
    // Aquí puedes actualizar tu estado `sucursales` cruzando por código ("01", "02", etc.)
    setSucursales((prev) =>
      prev.map((suc) => {
        const match = registros.find((r) => r.codigo === suc.codigo); // ajusta 'suc.codigo' al campo de tu objeto
        if (!match) return suc;

        // Ejemplo: actualizar saldoActual y recalcular crecimiento
        const nuevoSaldoActual = match.intGeneradoMes;
        const nuevoCrec = nuevoSaldoActual - suc.saldoAnterior;
        return {
          ...suc,
          saldoActual: nuevoSaldoActual,
          crec: nuevoCrec,
          porCumplir: nuevoCrec - suc.metaMensual,
        };
      })
    );
  };

  const componentesPorRubro = {
  "CARTERA DE CRÉDITO": <SubirRAD onReporteGuardado={handleReporteGuardado} />,
  "CAPTACIÓN": <SubirReporteFocoop onReporteGuardado={handleReporteGuardado} />,
  "SOCIOS": <SubirParteSocial onReporteGuardado={handleReporteGuardado} />,
  "VENCIDO": <SubirRAD onReporteGuardado={handleReporteGuardado} />,
};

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

        <>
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
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                        Ipsum has been the industry&apos;s standard dummy text ever since 1966.
                      </p>
                    </div>
                  </div>

                  {/* Leyendas + Separador + Botón Recopilatorio */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-space-md shrink-0 pl-12 md:pl-0">
                    <div className="flex items-center gap-space-md">
                      {LEGEND_RULES.map((l) => (
                        <div key={l.label} className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${l.dot}`} />
                          <span className="font-body-sm text-body-sm text-on-surface-variant">
                            {l.label}
                          </span>
                        </div>
                      ))}
                    </div>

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
            {showRecopilatorio && (<ModalRecopilatorio setShowRecopilatorio={setShowRecopilatorio}/>)}
          </>  

        {/* 1. KPIs Globales (Fijos - Vista Dirección) */}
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

        {/* Selector de Grupo (Filtra solo la tabla) */}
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

        {/* 3. Tabla Operativa y Seguimiento de Sucursales */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">Detalle por Sucursal</h2>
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
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Sucursal</th>
                  <th className="py-3 px-4">Grupo</th>
                  <th className="py-3 px-4 text-right">30/11/2026</th>
                  <th className="py-3 px-4 text-right">14/12/2026</th>
                  <th className="py-3 px-4 text-right">CREC</th>
                  <th className="py-3 px-4 text-right">Meta Mensual</th>
                  <th className="py-3 px-4 text-right">90%</th>
                  <th className="py-3 px-4 text-right">Por Cumplir</th>
                  <th className="py-3 px-4 w-40">Avance Meta</th>
                  <th className="py-3 px-4 text-center">Estado</th>
                </tr>
              </thead>
              {(() => {
                const grupo1 = filteredSucursales.filter((s) => s.grupo === 'grupo1');
                const grupo2 = filteredSucursales.filter((s) => s.grupo !== 'grupo1');

                const renderRow = (s) => {
                  const pct = (s.crec / s.metaMensual) * 100;
                  const barPct = Math.max(0, Math.min(pct, 100));
                  const st = getStatus(s);

                  return (
                    <tr
                      key={s.id}
                      onClick={() => handleOpenDrawer(s.id)}
                      className="hover:bg-neutral-50 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        <div className="flex items-center gap-2">
                          <span>{s.nombre}</span>
                          {/* {s.notas.length > 0 && (
                            <span
                              className="w-2 h-2 rounded-full bg-primary"
                              title="Tiene notas de seguimiento"
                            />
                          )} */}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">
                        {s.grupo === 'grupo1' ? 'Grupo 1' : 'Grupo 2'}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-slate-600">
                        {fmtCurrency(s.saldoAnterior)}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums font-medium text-slate-800">
                        {fmtCurrency(s.saldoActual)}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right tabular-nums font-semibold ${
                          s.crec >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {fmtCurrency(s.crec)}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-slate-700">
                        {fmtCurrency(s.metaMensual)}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums text-slate-500">
                        {fmtCurrency(s.meta90)}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-right tabular-nums font-semibold ${
                          s.porCumplir >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {fmtCurrency(s.porCumplir)}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-neutral-100 rounded-full overflow-hidden">
                            <div className={`h-full ${st.bar}`} style={{ width: `${barPct}%` }} />
                          </div>
                          <span className="text-xs font-semibold tabular-nums w-12 text-right">
                            {pct.toFixed(0)}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${st.badge}`}
                        >
                          {st.label}
                        </span>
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
                  </>
                );
              })()}
            </table>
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
        {activeSucursal && (() => {
          const pct = ((activeSucursal.crec / activeSucursal.metaMensual) * 100).toFixed(1);
          const faltante100 = activeSucursal.metaMensual - activeSucursal.crec;
          const ritmoDiario = faltante100 > 0 ? faltante100 / 12 : 0;

          return (
            <>
              <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Ficha de Seguimiento • {activeSucursal.grupo === 'grupo1' ? 'Grupo 1' : 'Grupo 2'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{activeSucursal.nombre}</h3>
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
                      Detalle de bonos
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">
                      Sucursal Matriz
                    </h2>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    4/4 Metas
                  </span>
                {/* </div> */}
                {/* <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg bg-neutral-50 border border-slate-200">
                    <span className="text-xs text-slate-500">Bonos Alcanzados</span>
                    <p className="text-xl font-bold text-slate-900 mt-0.5">25%</p>
                  </div>
                  <div className="p-3.5 rounded-lg bg-neutral-50 border border-slate-200">
                    <span className="text-xs text-slate-500">Avance de Bonos</span>
                    <p className={`text-base font-bold text-emerald-600`}>(4/4) Meta Cumplida</p> */}
                    {/* <p
                      className={`text-base font-bold ${
                        ritmoDiario > 0 ? 'text-amber-600' : 'text-emerald-600'
                      } mt-1`}
                    >
                      (4/4) {ritmoDiario > 0 ? `${fmtCurrency(ritmoDiario)}/día` : 'Meta cubierta'}
                    </p> */}
                  {/* </div> */}
                </div>

                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-sm">
                  <div className="p-3 flex justify-between">
                    <span className="text-slate-500">Cartera de crédito</span>
                    <span className="font-medium">10%</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-slate-500">Captación</span>
                    <span className="font-medium">5%</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-slate-500">Socios</span>
                    <span className="font-medium">5%</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-slate-500">Venecidos</span>
                    <span className="font-medium">5%</span>
                  </div>
                </div>

                <div>
                </div>
              </div>
            </>
          );
        })()}
      </aside>
    </div>
)}