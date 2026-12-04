import Icon from '../ui/Icon.jsx';

export default function NewGoalCard({ onClick }) {
  return (
    <div
      onClick={onClick}
      role="button"
      className="bg-surface-container-low hover:bg-surface-container-high border-2 border-dashed border-outline-variant/60 rounded-xl p-space-lg flex flex-col items-center justify-center text-center cursor-pointer transition-all group min-h-[380px]"
    >
      <div className="w-14 h-14 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
        <Icon name="add" className="text-[28px] text-secondary" />
      </div>
      <h3 className="font-headline-sm text-headline-sm text-primary font-bold mt-space-md">Crear Nuevo Objetivo</h3>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mt-1">
        Asigna responsables, define métricas numéricas o listas de hitos con contador de tiempo regresivo.
      </p>
      <span className="mt-space-md inline-flex items-center gap-1.5 font-label-md text-label-md text-secondary font-semibold group-hover:underline">
        Configurar meta ahora <Icon name="arrow_forward" className="text-[16px]" />
      </span>
    </div>
  );
}
