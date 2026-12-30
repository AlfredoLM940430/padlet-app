const moneda = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const entero = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 });
const esNumero = (v) => v !== null && v !== undefined && !Number.isNaN(Number(v));

export const fmtCurrency = (v) => {
    if (!esNumero(v)) return '—';
    const txt = `$${moneda.format(Math.abs(v))}`;
    return Number(v) < 0 ? `(${txt})` : txt;
};

export const fmtNumber = (v) => (esNumero(v) ? entero.format(v) : '—');

// El orden de las llaves es el orden de las tarjetas
export const RUBRO_CONFIG = {
    'CARTERA DE CRÉDITO': {
        label: 'Cartera de Crédito', actualKey: 'carteraTotal', metaKey: 'credito',
        format: fmtCurrency, invertida: false,
        icon: 'account_balance', color: 'text-slate-700 bg-slate-100',
    },
    CAPTACIÓN: {
        label: 'Captación', actualKey: 'captacionTotal', metaKey: 'captacion',
        format: fmtCurrency, invertida: false,
        icon: 'savings', color: 'text-emerald-700 bg-emerald-100',
    },
    SOCIOS: {
        label: 'Socios (Partes)', actualKey: 'partes', metaKey: 'socios',
        format: fmtNumber, invertida: false,
        icon: 'group', color: 'text-indigo-700 bg-indigo-100',
    },
    VENCIDO: {
        label: 'Cartera Vencida', actualKey: 'carteraVencido', metaKey: 'vencido',
        format: fmtCurrency, invertida: true, // bajar o no rebasar el tope es lo positivo
        icon: 'error', color: 'text-amber-700 bg-amber-100',
    },
};

// Clases escritas completas para que Tailwind las detecte
const ESTILOS = {
    slate: 'bg-slate-50 text-slate-600 border-slate-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

const estado = (key, label, color) => ({ key, label, badge: ESTILOS[color] });

export const getStatus = ({ crec, porCumplir, metaMensual, meta90 }, invertida) => {
    if (crec === null) return estado('proceso', 'Sin dato ant.', 'slate');
    if (porCumplir === null) return estado('sinDatos', 'Sin datos', 'slate');

    if (invertida) {
        if (crec <= 0) return estado('cumplida', 'Contención', 'emerald');
        if (crec > metaMensual) return estado('negativa', 'Excedió Tope', 'rose');
        return estado('proceso', 'En Límite', 'amber');
    }

    if (crec >= metaMensual) return estado('cumplida', 'Meta Cumplida', 'emerald');
    if (crec < 0) return estado('negativa', 'Contracción', 'rose');
    if (crec >= meta90) return estado('proceso', 'Sobre 90%', 'amber');
    return estado('proceso', 'En Proceso', 'indigo');
};

export const GRUPO_OPTIONS = [
    { key: 'all', label: 'Todas' },
    { key: 'grupo1', label: 'Grupo 1' },
    { key: 'grupo2', label: 'Grupo 2' },
];

export const FILTER_OPTIONS = [
    { key: 'all', label: 'Todas' },
    { key: 'cumplida', label: 'Cumplidas' },
    { key: 'proceso', label: 'En proceso' },
    { key: 'negativa', label: 'Contracción' },
];