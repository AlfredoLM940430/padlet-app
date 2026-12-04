import { Icon } from "../../../components/ui/Icon";

export default function AchievedGoals({ items, totalThisYear = 18 }) {
    return (
        <div className="mt-space-xl bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low rounded-2xl p-space-lg shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm mb-space-md">
                <div className="flex items-center gap-space-sm">
                    <div className="w-9 h-9 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shadow-sm">
                        <Icon name="emoji_events" className="text-[22px]" />
                    </div>
                    <div>
                        <h2 className="font-headline-sm text-headline-sm text-primary font-bold">Metas Recientemente Logradas 🎉</h2>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Reconocimiento a los equipos que cumplieron el 100% de sus metas este mes.
                        </p>
                    </div>
                </div>
                <span className="font-label-sm text-label-sm bg-surface-container-lowest text-primary font-semibold px-3 py-1.5 rounded-full shadow-sm">
                    Total completadas: {totalThisYear} este año
                </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {items.map((a) => (
                    <div key={a.id} className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-start gap-space-md">
                        <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim/40 text-on-tertiary-container flex items-center justify-center shrink-0 mt-0.5">
                            <Icon name="check_circle" className="text-[20px]" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed-variant px-2 py-0.5 rounded font-semibold">100% Cumplido</span>
                                <span className="font-body-sm text-body-sm text-on-surface-variant">{a.when}</span>
                            </div>
                            <h4 className="font-label-md text-label-md text-primary font-bold mt-1 truncate">{a.title}</h4>
                            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-0.5">{a.text}</p>
                            <div className="flex items-center justify-between mt-space-sm pt-2 border-t border-surface-container-high/50 font-label-sm text-label-sm">
                                <span className="text-on-surface-variant">
                                    Líder: <strong className="text-primary font-semibold">{a.leader}</strong>
                                </span>
                                <div className="flex items-center gap-1 text-on-tertiary-container font-semibold">
                                    <Icon name={a.badge.icon} className="text-[16px]" />
                                    <span>{a.badge.label}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
)}
