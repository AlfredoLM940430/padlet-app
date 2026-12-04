import { statusFilters, owners, horizons } from '../../../../data/metas.js';
import FilterChip from '../../../components/ui/FilterChip.jsx';
import { Icon } from '../../../components/ui/Icon.jsx';

const selectWrap = 'flex items-center gap-1.5 bg-surface-container-low px-3 py-1 rounded-lg';
const selectCls = 'bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer';

export default function GoalFilters({ status, onStatus, counts, owner, onOwner, horizon, onHorizon }) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-sm shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-sm">
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
        {statusFilters.map((s) => (
          <FilterChip key={s.key} active={status === s.key} onClick={() => onStatus(s.key)} className="!px-3">
            {s.label} ({counts[s.key] ?? 0})
          </FilterChip>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-space-sm pt-2 lg:pt-0">
        <div className={selectWrap}>
          <Icon name="person" className="text-on-surface-variant text-[18px]" />
          <select value={owner} onChange={(e) => onOwner(e.target.value)} className={selectCls}>
            {owners.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className={selectWrap}>
          <Icon name="calendar_today" className="text-on-surface-variant text-[18px]" />
          <select value={horizon} onChange={(e) => onHorizon(e.target.value)} className={selectCls}>
            {horizons.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
