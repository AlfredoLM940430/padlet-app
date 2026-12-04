import { Icon } from "../../../components/ui/Icon";
import { colorMap } from "../api/notas";

export default function NotesToolbar({ color, onColor, onCompose }) {
    return (
        <section className="w-full px-margin py-space-md">
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-space-md">
                <div className="flex items-center gap-space-md">
                    <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm">
                        <Icon name="sticky_note_2" fill className="text-[28px]" />
                    </div>
                    <div>
                        <div className="flex items-center gap-space-xs flex-wrap">
                            <h1 className="font-headline-md text-headline-md text-primary tracking-tight">Notas Adhesivas del Equipo</h1>
                            <span className="bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm px-2 py-0.5 rounded-full uppercase tracking-wider">
                                Tablón Activo
                            </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Lienzo colaborativo para ideas espontáneas, agradecimientos y recordatorios ágiles.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-space-md">
                    <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-xl shadow-sm">
                        <span className="font-label-sm text-label-sm text-on-surface-variant mr-1">Tono:</span>
                            {Object.entries(colorMap).map(([key, c]) => (
                                <button
                                    key={key}
                                    type="button"
                                    title={c.title}
                                    onClick={() => onColor(key)}
                                    className={`w-6 h-6 rounded-full ${c.swatch} transition-all hover:scale-110 active:scale-95 ${color === key ? 'ring-2 ring-secondary' : ''}`}
                                />
                            ))}
                    </div>

                    <button
                        type="button"
                        onClick={onCompose}
                        className="flex items-center gap-1.5 bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md px-4 py-2 rounded-xl transition-all shadow-md active:scale-95"
                    >
                        <Icon name="push_pin" className="text-[18px]" />
                        <span>Pegar Nueva Nota</span>
                    </button>
                </div>
            </div>
        </section>
)}
