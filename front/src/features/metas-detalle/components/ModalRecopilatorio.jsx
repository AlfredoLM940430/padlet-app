import { useMemo } from "react";
import { Icon } from "../../../components/ui/Icon"

const BONO_CONFIG = {
    cartera:   { label: "Cartera",   dot: "bg-emerald-500", badge: "bg-blue-50 text-blue-700 border-blue-200/70" },
    captacion: { label: "Captación", dot: "bg-emerald-500", badge: "bg-blue-50 text-blue-700 border-blue-200/70" },
    socios:    { label: "Socios",    dot: "bg-emerald-500", badge: "bg-blue-50 text-blue-700 border-blue-200/70" },
    vencidos:  { label: "Vencidos",  dot: "bg-emerald-500", badge: "bg-blue-50 text-blue-700 border-blue-200/70" },
};

const mapDesgloseToBonos = (desglose = {}) => {
    const entries = [
        { tipo: "cartera",   porcentaje: Number(desglose.credito ?? 0) },
        { tipo: "captacion", porcentaje: Number(desglose.captacion ?? 0) },
        { tipo: "socios",    porcentaje: Number(desglose.socios ?? 0) },
        { tipo: "vencidos",  porcentaje: Number(desglose.vencido ?? 0) },
    ];

    return entries.filter((b) => b.porcentaje > 0);
};

export default function ModalRecopilatorio ({ setShowRecopilatorio, sucursales = [] }) {

    const sucursalesOrdenadas = useMemo(() => {
        return [...sucursales].sort((a, b) => {
            const numA = Number(a.codigo);
            const numB = Number(b.codigo);

            if (Number.isNaN(numA) && Number.isNaN(numB)) return 0;
            if (Number.isNaN(numA)) return 1;
            if (Number.isNaN(numB)) return -1;

            return numA - numB;
        });
    }, [sucursales]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setShowRecopilatorio(false)}
        >
            <div
                className="w-full max-w-lg rounded-2xl bg-surface-container-lowest border border-slate-200/80 shadow-xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header del modal */}
                <div className="flex items-center justify-between px-space-md py-3.5 border-b border-slate-200/80">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-secondary-container/40 flex items-center justify-center text-on-secondary-container">
                            <Icon name="summarize" className="text-[18px]" />
                        </div>
                        <h3 className="font-label-md text-label-md text-primary font-semibold">
                            Recopilatorio de bono
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowRecopilatorio(false)}
                        className="p-1 rounded-lg text-on-surface-variant hover:bg-slate-100 transition-colors cursor-pointer"
                        aria-label="Cerrar modal"
                    >
                        <Icon name="close" className="text-[20px]" />
                    </button>
                </div>

                {/* Contenido del modal */}
                <div className="p-space-md max-h-[70vh] overflow-y-auto space-y-2.5">
                    {sucursalesOrdenadas.map((sucursal) => {
                        const bonosActivos = mapDesgloseToBonos(sucursal.bonos?.desglose);
                        const total =
                            sucursal.bonos?.totalPorcentaje ??
                            bonosActivos.reduce((acc, b) => acc + b.porcentaje, 0);

                        return (
                            <div
                                key={sucursal.id ?? sucursal.codigo}
                                className="flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-200/80 bg-slate-50/40 hover:bg-slate-50 transition-colors"
                            >
                                {/* Nombre de sucursal y desglose con etiqueta */}
                                <div className="min-w-0">
                                    <span className="font-label-md text-label-md text-primary font-semibold block">
                                        {sucursal.nombre}
                                    </span>

                                    <div className="flex items-center flex-wrap gap-1.5 mt-2">
                                        {bonosActivos.length > 0 ? (
                                            bonosActivos.map((bono, idx) => {
                                                const cfg = BONO_CONFIG[bono.tipo];
                                                if (!cfg) return null;

                                                return (
                                                    <span key={bono.tipo} className="inline-flex items-center gap-1.5">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border font-body-sm text-xs font-medium ${cfg.badge}`}
                                                        >
                                                            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                                                            <span>{cfg.label}</span>
                                                            <span className="font-bold">{bono.porcentaje}%</span>
                                                        </span>
                                                        {idx < bonosActivos.length - 1 && (
                                                            <span className="text-on-surface-variant/50 text-xs font-medium">
                                                                +
                                                            </span>
                                                        )}
                                                    </span>
                                                );
                                            })
                                        ) : (
                                            <span className="font-body-sm text-xs text-on-surface-variant italic">
                                                Sin bonos asignados
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Total destacado a la derecha */}
                                <div className="text-right shrink-0 pl-3 border-l border-slate-200/80">
                                    <span className="block font-body-sm text-[11px] uppercase tracking-wide text-on-surface-variant">
                                        Total
                                    </span>
                                    <span
                                        className={`font-label-md text-lg font-bold ${
                                            total > 0 ? "text-primary" : "text-on-surface-variant/60"
                                        }`}
                                    >
                                        {total}%
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer del modal */}
                <div className="px-space-md py-3 bg-slate-50/70 border-t border-slate-200/60 flex justify-end">
                    <button
                        type="button"
                        onClick={() => setShowRecopilatorio(false)}
                        className="px-4 py-1.5 rounded-lg bg-surface-container-lowest border border-slate-200 hover:bg-slate-100 text-on-surface-variant font-label-md text-label-md font-medium transition-colors cursor-pointer"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
};