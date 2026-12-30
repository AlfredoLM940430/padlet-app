import { Icon } from "../../../../components/ui/Icon";

const NUM = 'py-3.5 px-4 text-right tabular-nums';

const colorPor = (valor, invertida) => {
    if (valor === null) return 'text-slate-400';
    return (invertida ? valor <= 0 : valor >= 0) ? 'text-emerald-600' : 'text-rose-600';
};

const colorFila = (porCumplir, invertida) => {
    if (porCumplir === null) return 'hover:bg-neutral-50'; // sin datos, sin color

    const cumple = invertida ? porCumplir <= 0 : porCumplir >= 0;
    return cumple
        ? 'bg-emerald-50 hover:bg-emerald-100'
        : 'bg-orange-50 hover:bg-orange-100';
};

function FilaSucursal({ s, config, onSelect }) {
    const { format, invertida, metaKey } = config;
    const bono = s.bonos?.desglose?.[metaKey] ?? 0;

    console.log(s);
    
    return (
            <tr
                onClick={() => onSelect(s.id)}
                className={`${colorFila(s.porCumplir, invertida)} transition-colors cursor-pointer`}
            >
            <td className="py-3.5 px-4 font-semibold text-slate-900">{s.nombre}</td>
            <td className="py-3.5 px-4 text-xs text-slate-500">{s.grupo === 'grupo1' ? 'Grupo 1' : 'Grupo 2'}</td>
            <td className={`${NUM} text-slate-600`}>{format(s.saldoAnterior)}</td>
            <td className={`${NUM} font-medium text-slate-800`}>{format(s.saldoActual)}</td>
            <td className={`${NUM} font-semibold ${colorPor(s.crec, invertida)}`}>{format(s.crec)}</td>
            <td className={`${NUM} text-slate-700`}>{format(s.metaMensual)}</td>
            {!invertida && <td className={`${NUM} text-slate-500`}>{format(s.meta90)}</td>}
            <td className={`${NUM} font-semibold ${colorPor(s.porCumplir, invertida)}`}>{format(s.porCumplir)}</td>
            <td className="py-3.5 px-4 text-center">
                <span className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${s.status.badge}`}>
                    {s.status.label}
                </span>
            </td>
            <td className="py-3.5 px-4 text-center tabular-nums">
                <div className="inline-flex items-center gap-1.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                        bono > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                        {bono}%
                    </span>
                    {s.bonos?.liderEn?.[metaKey] && <Icon name="crown" className="bg-amber-100" />}
                </div>
            </td>
        </tr>
    );
}

export default function TablaSucursales({ sucursales, config, onSelect }) {
    const columnas = [
        'Sucursal', 'Grupo', 'Anterior', 'Actual', 'CREC', 'Meta Mensual',
        ...(config.invertida ? [] : ['90%']),
        'Por Cumplir', 'Estado', 'Bono',
    ];
    const alinear = (c) =>
        ['Sucursal', 'Grupo', 'Bono'].includes(c) ? '' : c === 'Estado' ? 'text-center' : 'text-right';

    // La lista ya viene ordenada: grupo 1 y luego grupo 2
    const inicioGrupo2 = sucursales.findIndex((s) => s.grupo === 'grupo2');

    return (
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-neutral-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {columnas.map((c) => (
                        <th key={c} className={`py-3 px-4 ${alinear(c)} ${c === 'Bono' ? 'w-40' : ''}`}>{c}</th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
                {sucursales.flatMap((s, i) => {
                    const fila = <FilaSucursal key={s.id} s={s} config={config} onSelect={onSelect} />;
                    if (i !== inicioGrupo2 || i === 0) return [fila];
                    return [
                        <tr key="separador" className="bg-slate-100/80 border-y-2 border-slate-200">
                            <td colSpan={columnas.length} className="py-2 px-4 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                Grupo 2
                            </td>
                        </tr>,
                        fila,
                    ];
                })}
                {sucursales.length === 0 && (
                    <tr>
                        <td colSpan={columnas.length} className="py-8 text-center text-sm text-slate-500">
                            No se encontraron sucursales con los filtros aplicados.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}