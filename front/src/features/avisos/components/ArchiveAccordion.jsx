import { useState } from "react";
import { Icon } from "../../../components/ui/Icon";

export default function ArchiveAccordion({ items, totalCount = 34 }) {

    const [open, setOpen] = useState(false);

    return (
        <div className="w-full bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-md">
            <div
                className="flex items-center justify-between cursor-pointer select-none"
                onClick={() => setOpen((o) => !o)}
                role="button"
                aria-expanded={open}
            >
                <div className="flex items-center gap-space-sm">
                    <Icon name="inventory_2" className="text-on-surface-variant text-[22px]" />
                    <div className="flex flex-col">
                        <span className="font-headline-sm text-headline-sm text-primary">Archivo Histórico de Circulares</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                            Consultar avisos caducados, minutas anteriores y circulares de 2024
                        </span>
                    </div>
                </div>
                <span className="flex items-center gap-1 font-label-md text-label-md text-primary px-3 py-1.5 rounded-lg hover:bg-surface-container transition-colors">
                    {open ? 'Ocultar historial' : `Desplegar historial (${items.length})`}
                    <Icon name="expand_more" className={`text-[18px] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                </span>
            </div>
            {open && (
                <div className="flex flex-col gap-2 pt-2 border-t border-surface-container-highest">
                    {items.map((it) => (
                    <div key={it._id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-surface-container-lowest gap-2 hover:bg-surface-bright transition-colors">
                        <div className="flex items-center gap-3">
                            <Icon name="description" className="text-outline text-[20px]" />
                            <div>
                                <p className="font-label-md text-label-md text-primary">{it.title}</p>
                                <span className="font-body-sm text-body-sm text-on-surface-variant">{it.body}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="px-2 py-0.5 rounded text-on-surface-variant bg-surface-container font-label-sm text-label-sm">{it.meta}</span>
                        </div>
                    </div>
                    ))}
                </div>
            )}
        </div>
)}
