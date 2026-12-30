import { Icon } from "../../../../components/ui/Icon";

export const KpiCards = ({kpis, selectedRubro, setSelectedRubro}) => {
    return (
   <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => {
            const isSelected = selectedRubro === k.title;
            const ancho = Math.max(0, Math.min(k.avance ?? 0, 100));

            return (
                <button
                    key={k.title}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedRubro(k.title)}
                    className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                        isSelected
                            ? 'border-primary ring-2 ring-primary/15 bg-slate-50 shadow-md'
                            : 'border-slate-200 bg-white shadow-sm'
                    }`}
                >
                    <div className="flex items-center justify-between gap-2">
                        <div className={`p-2 rounded-xl flex ${k.color}`}>
                            <Icon name={k.icon} className="text-[20px] leading-none" />
                        </div>
                        {k.cumplida && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
                                <Icon name="star" className="text-[14px] leading-none" />
                                META GLOBAL
                            </span>
                        )}
                    </div>

                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {k.title}
                    </p>
                    <p className="text-2xl font-bold tabular-nums text-slate-900">{k.value}</p>

                    <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${
                                k.cumplida ? 'bg-emerald-500' : 'bg-rose-400'
                            }`}
                            style={{ width: `${ancho}%` }}
                        />
                    </div>

                    <div className="mt-2 flex flex-wrap justify-between gap-x-2 text-xs text-slate-500">
                        <span>{k.sub}</span>
                        {k.avance !== null && (
                            <span className={`font-semibold ${k.valColor || ''}`}>{k.avance}%</span>
                        )}
                    </div>
                </button>
            );
        })}
    </section>
)}