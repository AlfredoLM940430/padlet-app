import Icon from '../ui/Icon.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import DonutChart from '../ui/DonutChart.jsx';

const card = 'bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden hover:shadow-md transition-shadow';

export default function MetricsRow({ total, atRisk, quarterly = 85, quarterlyTarget = 80, globalPct = 68, milestonesDone = 26, milestonesTotal = 38 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
      <div className={card}>
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Compromisos</span>
            <div className="font-display-lg text-display-lg text-primary font-bold mt-1">{total}</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
            <Icon name="flag" className="text-[22px]" />
          </div>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
          <span className="inline-flex items-center text-on-tertiary-container font-label-sm text-label-sm font-semibold">
            <Icon name="arrow_upward" className="text-[16px]" /> +3
          </span>
          <span>nuevas esta semana</span>
        </div>
      </div>

      <div className={card}>
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Logro Trimestral</span>
            <div className="font-display-lg text-display-lg text-primary font-bold mt-1">{quarterly}%</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
            <Icon name="verified" className="text-[22px]" />
          </div>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between">
          <ProgressBar value={quarterly} height="h-1.5" />
          <span className="ml-2 font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">Meta {quarterlyTarget}%</span>
        </div>
      </div>

      <div className={card}>
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-error uppercase tracking-wider font-semibold">En Riesgo / Urgente</span>
            <div className="font-display-lg text-display-lg text-error font-bold mt-1">{String(atRisk).padStart(2, '0')}</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-error-container flex items-center justify-center text-on-error-container">
            <Icon name="warning" className="text-[22px]" />
          </div>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
          <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
          <span>Vencen en menos de 5 días</span>
        </div>
      </div>

      <div className="bg-primary text-on-primary rounded-xl p-space-md shadow-md flex items-center justify-between relative overflow-hidden">
        <div>
          <span className="font-label-sm text-label-sm text-primary-fixed-dim uppercase tracking-wider">Progreso Global</span>
          <div className="font-display-lg text-display-lg text-on-primary font-bold mt-1">{globalPct}%</div>
          <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-0.5">
            {milestonesDone} de {milestonesTotal} hitos aprobados
          </p>
        </div>
        <DonutChart value={globalPct} strokeWidth={3.5} trackClass="text-surface-tint" trackOpacity={0.3} barClass="text-secondary-container">
          <Icon name="trending_up" className="text-[20px] text-secondary-container" />
        </DonutChart>
      </div>
    </div>
  );
}
