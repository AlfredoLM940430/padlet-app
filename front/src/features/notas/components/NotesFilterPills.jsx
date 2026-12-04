import FilterChip from "../../../components/ui/FilterChip";
import { columns } from "../api/notas";

export default function NotesFilterPills({ active, onChange, counts, total }) {
    return (
        <section className="w-full px-margin pb-space-xs">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mr-1">Filtrar:</span>
                <FilterChip active={active === 'all'} onClick={() => onChange('all')}>
                    Todos ({total})
                </FilterChip>
                {columns.map((c) => (
                    <FilterChip key={c.key} active={active === c.key} onClick={() => onChange(c.key)}>
                    {c.emoji} {c.title} ({counts[c.key] ?? 0})
                    </FilterChip>
                ))}
            </div>
        </section>
)}
