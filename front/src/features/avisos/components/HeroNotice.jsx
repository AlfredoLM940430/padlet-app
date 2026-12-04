import Icon from '../ui/Icon.jsx';
import Avatar from '../ui/Avatar.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';

export default function HeroNotice({ notice, acknowledged, onToggleAck }) {
  const read = notice.read + (acknowledged ? 1 : 0);
  const pct = Math.round((read / notice.total) * 100);
  const missing = notice.total - read;

  return (
    <section className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-md transition-all hover:shadow-lg">
      <div className="absolute top-0 left-0 w-2.5 h-full bg-error" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg p-space-lg md:p-space-xl">
        <div className="lg:col-span-8 flex flex-col justify-between gap-space-md">
          <div className="flex flex-col gap-space-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-error text-on-error font-label-sm text-label-sm tracking-wide uppercase">
                <Icon name="priority_high" className="text-[15px]" /> Urgente · Requiere Acuse
              </span>
              <span className="px-2.5 py-1 rounded-md bg-surface-container text-on-surface-variant font-label-sm text-label-sm">Ref: {notice.ref}</span>
              <span className="px-2.5 py-1 rounded-md bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">{notice.dept}</span>
              <span className="text-on-surface-variant font-body-sm text-body-sm ml-auto flex items-center gap-1">
                <Icon name="schedule" className="text-[16px]" /> {notice.deadline}
              </span>
            </div>
            <h2 className="font-headline-md text-headline-md text-primary font-bold">{notice.title}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{notice.body}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm py-2">
              {notice.steps.map((s) => (
                <div key={s} className="flex items-center gap-2 text-on-surface font-body-sm text-body-sm bg-surface-container-low p-2.5 rounded-lg">
                  <Icon name="check_circle" className="text-secondary text-[20px]" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-space-md pt-space-sm border-t border-surface-container-high">
            <div className="flex items-center gap-space-md">
              <div className="flex items-center gap-2">
                <Avatar name={notice.author} size="md" />
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-primary">{notice.author}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{notice.role}</span>
                </div>
              </div>
              <div className="h-6 w-px bg-surface-container-highest hidden sm:block" />
              <div className="flex items-center gap-1 text-on-surface-variant font-body-sm text-body-sm">
                <Icon name="visibility" className="text-[16px]" /> {read} / {notice.total} colaboradores
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors">
                <Icon name="download" className="text-[18px]" />
                <span>{notice.pdf}</span>
              </button>
              <button
                type="button"
                onClick={onToggleAck}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-label-md text-label-md shadow-sm transition-all ${
                  acknowledged
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                    : 'bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary'
                }`}
              >
                <Icon name={acknowledged ? 'check_circle' : 'assignment_turned_in'} className="text-[18px]" />
                <span>{acknowledged ? 'Enterado(a) ✓' : 'Marcar como Enterado(a)'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Avance Global de Acuses</span>
              <span className="font-label-md text-label-md text-secondary">{pct}% Completado</span>
            </div>
            <div className="mt-1">
              <ProgressBar value={pct} height="h-2.5" barClass="bg-secondary" />
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Faltan {missing} colaboradores por confirmar recepción y cumplimiento.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-sm rounded-lg flex items-center gap-space-sm">
            <div className="w-10 h-10 rounded-lg bg-error-container text-on-error-container flex items-center justify-center shrink-0">
              <Icon name="warning" className="text-[22px]" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-md text-label-md text-primary truncate">{notice.cutoff.title}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant truncate">{notice.cutoff.when}</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm pt-2">
            <span>Canal de Soporte Directo:</span>
            <a href="#soporte" className="text-primary font-bold hover:underline flex items-center gap-0.5">
              <span>{notice.support}</span>
              <Icon name="arrow_outward" className="text-[14px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
