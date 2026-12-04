import { useNavigate } from "react-router";
import { categories } from "../api/metas";
import { Icon } from "../../../components/ui/Icon";
import ProgressBar from "../../../components/ui/ProgressBar";

const MAX_VISIBLE_MILESTONES = 4;
const fallbackCat = {
    chip: 'bg-surface-container-highest text-on-surface-variant',
    accent: 'bg-outline',
    bar: 'bg-outline',
    hover: 'group-hover:text-on-surface',
};

export function goalPercent(metric) {
    return metric.percent ?? Math.round((metric.current / metric.target) * 100);
}

export default function GoalCard({ goal, onToggleMilestone }) {

    const navigate = useNavigate();
    
    const critical = goal.tone === 'critical';
    const cat = critical
        ? categories['Critico']
        : (categories[goal.category] ?? fallbackCat);

    const pct = goalPercent(goal.metric);
    const m = goal.metric;

    const visibleMilestones = goal.milestones.slice(0, MAX_VISIBLE_MILESTONES);
    const hiddenCount = goal.milestones.length - visibleMilestones.length;
    
    return (
        <article
            className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-surface-container-lowest p-space-lg shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                critical
                    ? 'border-error/30 hover:border-error/50'
                    : 'border-outline-variant/40 hover:border-outline-variant'
            }`}
        >
            <div className={`absolute inset-x-0 top-0 h-1 ${cat.accent}`} />
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-25 ${cat.accent}`}
            />

            <div className="relative">
                <div className="mb-space-md flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-label-sm text-label-sm font-medium ${cat.chip}`}
                        >
                            {goal.icon && <Icon name={goal.icon} className="text-[14px]" />}
                            {goal.category}
                        </span>

                        {goal.riskLabel ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-error/10 px-2.5 py-1 font-label-sm text-label-sm font-medium text-error">
                                <Icon name="warning" className="text-[13px]" />
                                {goal.riskLabel}
                            </span>
                        ) : (
                            <span className="rounded-full bg-surface-container px-2.5 py-1 font-label-sm text-label-sm text-on-surface-variant">
                                {goal.horizon}
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        aria-label="Más opciones"
                        title="Más opciones"
                        onClick={() => navigate('/metas-detalle')}
                        className="-mr-1 -mt-1 rounded-full p-1.5 text-on-surface-variant/60 opacity-0 transition-all hover:bg-surface-container-high hover:text-primary focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 group-hover:opacity-100"
                    >
                        Ver mas
                        {/* <Icon name="more_vert" className="text-[18px]" /> */}
                    </button>
                </div>

                <h2
                    className={`line-clamp-2 font-headline-sm text-headline-sm font-bold leading-snug tracking-tight text-on-surface transition-colors ${cat.hover}`}
                >
                    {goal.title}
                </h2>

                <div className="mt-space-md rounded-2xl bg-surface-container-low/60 p-space-md">
                    <div className="mb-2.5 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                            <span className="block truncate font-label-sm text-label-sm font-medium text-on-surface-variant">
                                {m.label}
                            </span>
                            <span className="mt-0.5 block font-label-md text-label-md tabular-nums text-on-surface-variant">
                                {m.target ? (
                                    <>
                                        <span className="font-semibold text-on-surface">
                                            {m.current.toLocaleString('es-MX')}
                                        </span>
                                        {' / '}
                                        {m.target.toLocaleString('es-MX')}
                                        {m.unit ? ` ${m.unit}` : ''}
                                    </>
                                ) : (
                                    m.note ?? ''
                                )}
                            </span>
                        </div>

                        <span
                            className={`shrink-0 text-3xl font-extrabold leading-none tabular-nums tracking-tight ${
                                critical ? 'text-error' : 'text-primary'
                            }`}
                        >
                            {pct}
                            <span className="ml-0.5 text-lg font-bold opacity-70">%</span>
                        </span>
                    </div>

                    <ProgressBar value={pct} barClass={cat.bar} />
                </div>

                {goal.milestones.length > 0 && (
                    <div className="mt-space-lg">
                        <div className="mb-2 flex items-center justify-between">
                            <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider text-on-surface-variant/80">
                                Avance de metas:
                            </span>
                            <span className="font-label-sm text-label-sm tabular-nums text-on-surface-variant/60">
                                {goal.milestones.filter((x) => x.complete >= 100).length}/
                                {goal.milestones.length}
                            </span>
                        </div>

                        <ul className="space-y-1">
                            {visibleMilestones.map((ms) => {
                                const isDone = ms.complete >= 100;

                                return (
                                    <li
                                        key={ms.label}
                                        className={`flex items-center justify-between gap-3 rounded-xl px-2.5 py-1.5 font-body-sm text-body-sm transition-colors ${
                                            ms.critical && !isDone
                                                ? 'bg-error/5'
                                                : 'hover:bg-surface-container-low'
                                        }`}
                                    >
                                        <div className="flex min-w-0 items-center gap-2.5">
                                            <Icon
                                                name={
                                                    isDone
                                                        ? 'check_circle'
                                                        : ms.critical
                                                        ? 'error'
                                                        : 'radio_button_unchecked'
                                                }
                                                className={`shrink-0 text-[18px] ${
                                                    isDone
                                                        ? 'text-primary'
                                                        : ms.critical
                                                        ? 'text-error'
                                                        : 'text-on-surface-variant/40'
                                                }`}
                                            />
                                            <span
                                                className={`truncate ${
                                                    isDone
                                                        ? 'text-on-surface-variant/60 line-through'
                                                        : ms.critical
                                                        ? 'font-medium text-error'
                                                        : 'text-on-surface'
                                                }`}
                                            >
                                                {ms.label}
                                            </span>
                                        </div>

                                        <span
                                            className={`shrink-0 rounded-full px-2 py-0.5 font-label-sm text-label-sm tabular-nums ${
                                                isDone
                                                    ? 'bg-primary/10 font-medium text-primary'
                                                    : ms.critical
                                                    ? 'bg-error/10 font-semibold text-error'
                                                    : 'bg-surface-container text-on-surface-variant'
                                            }`}
                                        >
                                            {ms.complete}%
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>

                        {hiddenCount > 0 && (
                            <button
                                type="button"
                                className="mt-1.5 ml-2.5 font-label-sm text-label-sm font-medium text-primary hover:underline"
                            >
                                +{hiddenCount} {hiddenCount === 1 ? 'hito más' : 'hitos más'}
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Pie */}
            <div className="relative mt-space-lg flex items-center justify-between gap-2 border-t border-outline-variant/30 pt-space-sm">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label-md text-label-md ${
                        critical
                            ? 'bg-error/10 font-semibold text-error'
                            : 'bg-surface-container text-on-surface-variant'
                    }`}
                >
                    <Icon name={critical ? 'alarm' : 'schedule'} className="text-[16px]" />
                    {goal.remaining}
                </span>
            </div>
        </article>
    );
}
