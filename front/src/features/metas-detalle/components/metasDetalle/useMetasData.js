import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { recapApi } from '../../api/recapApi'; // ajusta la ruta
import { RUBRO_CONFIG, getStatus } from './Metas';

const construirKpis = (resumen) =>
    Object.entries(RUBRO_CONFIG).map(([title, c]) => {
        const crecimiento = resumen?.incremento?.[c.actualKey] ?? null;
        const porCumplir = resumen?.porCumplir?.[c.metaKey] ?? null;
        const cumplida =
            porCumplir === null ? null : c.invertida ? porCumplir <= 0 : porCumplir >= 0;

        const meta = resumen?.metas?.[c.metaKey] ?? 0;
        const avance =
            crecimiento !== null && meta > 0 ? Math.round((crecimiento / meta) * 100) : null;

        return {
            title,
            icon: c.icon,
            color: c.color,
            cumplida,
            avance,
            value: c.format(resumen?.[c.actualKey]),
            sub: crecimiento === null
                ? 'Sin datos para comparar'
                : `Crec: ${c.format(crecimiento)} / Meta: ${c.format(resumen?.metas?.[c.metaKey] ?? 0)}`,
            valColor:
                cumplida === null ? undefined : cumplida ? 'text-emerald-600' : 'text-rose-600',
        };
    });

const normalizar = (s, { actualKey, metaKey, invertida }) => {
    const saldoActual = s[actualKey] ?? 0;
    const saldoAnterior = s.anterior?.[actualKey] ?? null;
    const fila = {
        id: s.sucursal,
        codigo: String(s.sucursal).padStart(2, '0'),
        grupo: String(s.grupo) === '1' ? 'grupo1' : 'grupo2',
        nombre: s.nombre ?? `Sucursal ${s.sucursal}`,
        saldoActual,
        saldoAnterior,
        crec: s.incremento?.[actualKey] ?? (saldoAnterior !== null ? saldoActual - saldoAnterior : null),
        metaMensual: s.metas?.[metaKey] ?? 0,
        meta90: s.metas90?.[metaKey] ?? 0,
        porCumplir: s.porCumplir?.[metaKey] ?? null,
        porcentaje: s.porcentaje?.[actualKey] ?? null,
        promedioDiario: s.promedioDiario?.[actualKey] ?? null,
        notas: s.notas ?? [],
        bonos: s.bonos ?? null,
    };
    // El estado se calcula una sola vez y lo usan el filtro y la tabla
    fila.status = getStatus(fila, invertida);
    return fila;
};

// Grupo 1 primero, sin dato al final, y después por crecimiento
const comparar = (invertida) => (a, b) => {
    if (a.grupo !== b.grupo) return a.grupo === 'grupo1' ? -1 : 1;
    if (a.crec === null || b.crec === null) {
        if (a.crec === b.crec) return a.id - b.id;
        return a.crec === null ? 1 : -1;
    }
    return invertida ? a.crec - b.crec : b.crec - a.crec;
};

export function useMetasData({ rubro, grupo, filtro, busqueda }) {
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['recap'],
        queryFn: () => recapApi.getRecap(),
    });

    const config = RUBRO_CONFIG[rubro];

    const kpis = useMemo(() => construirKpis(data?.resumen), [data]);

    // Solo cambia con los datos o el rubro (no al escribir en el buscador)
    const ordenadas = useMemo(
        () => (data?.sucursales ?? [])
            .map((s) => normalizar(s, config))
            .sort(comparar(config.invertida)),
        [data, config]
    );

    const sucursales = useMemo(() => {
        const texto = busqueda.trim().toLowerCase();
        return ordenadas.filter((s) =>
            (grupo === 'all' || s.grupo === grupo) &&
            (filtro === 'all' || s.status.key === filtro) &&
            s.nombre.toLowerCase().includes(texto)
        );
    }, [ordenadas, grupo, filtro, busqueda]);

    return { config, kpis, sucursales, isLoading, isError, refetch };
}