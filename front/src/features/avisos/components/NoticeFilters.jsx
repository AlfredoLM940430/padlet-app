import Icon from '../ui/Icon.jsx';
import FilterChip from '../ui/FilterChip.jsx';
import { departments, urgencyOptions } from '../../data/avisos.js';

export default function NoticeFilters({ dept, onDept, urgency, onUrgency, search, onSearch, counts }) {
  return (
    <div className="w-full p-space-md bg-surface-container rounded-xl flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mr-1">Filtrar:</span>
        {departments.map((d) => (
          <FilterChip key={d.key} variant="solid" active={dept === d.key} onClick={() => onDept(d.key)}>
            {d.label} ({counts[d.key] ?? 0})
          </FilterChip>
        ))}
      </div>
      <div className="flex items-center gap-space-sm flex-wrap sm:flex-nowrap">
        <div className="relative w-full sm:w-48">
          <select
            value={urgency}
            onChange={(e) => onUrgency(e.target.value)}
            className="w-full appearance-none bg-surface-container-lowest text-on-surface font-label-md text-label-md pl-3 pr-8 py-2 rounded-lg cursor-pointer focus:outline-none focus:bg-surface-container-high"
          >
            {urgencyOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <Icon name="unfold_more" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant text-[18px]" />
        </div>
        <div className="relative w-full sm:w-64">
          <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Buscar palabras clave, circular..."
            className="w-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body-sm text-body-sm pl-9 pr-3 py-2 rounded-lg focus:outline-none focus:bg-surface-container-high transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
