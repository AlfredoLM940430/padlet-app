import { useState } from 'react';
import ModalRecopilatorio from '../ModalRecopilatorio';
import { Icon } from '../../../../components/ui/Icon';

export default function Encabezado({ sucursales, accion }) {
    const [showCriterios, setShowCriterios] = useState(false);
    const [showRecopilatorio, setShowRecopilatorio] = useState(false);

    return (
        <>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-space-xs">
                <div className="space-y-space-xs max-w-3xl">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/30 text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                        <Icon name="verified" className="text-[14px]" />
                        Ciclo Diciembre 2026
                    </span>
                    <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                        Tablero de Rendimiento &amp; Cumplimiento por Sucursal
                    </h1>
                </div>

                <div className="flex flex-wrap items-center gap-space-sm">
                    <button
                        type="button"
                        onClick={() => setShowCriterios((v) => !v)}
                        className="flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md px-3.5 py-2 rounded-lg transition-colors shadow-sm"
                    >
                        <Icon name="info" className="text-[18px] text-secondary" />
                        <span>Criterios del Bono</span>
                    </button>
                    {accion}
                </div>
            </div>

            {showCriterios && (
                <div className="rounded-xl bg-surface-container-lowest border border-slate-200/80 p-space-md shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-md">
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
                    <button
                        type="button"
                        onClick={() => setShowRecopilatorio(true)}
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary-container/40 hover:bg-secondary-container/70 text-on-secondary-container font-label-md text-label-md font-medium transition-colors cursor-pointer"
                    >
                        <Icon name="summarize" className="text-[18px]" />
                        <span>Recopilatorio</span>
                    </button>
                </div>
            )}

            {showRecopilatorio && (
                <ModalRecopilatorio setShowRecopilatorio={setShowRecopilatorio} sucursales={sucursales} />
            )}
        </>
    );
}