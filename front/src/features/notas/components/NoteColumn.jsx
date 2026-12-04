import { Icon } from "../../../components/ui/Icon";

export default function NoteColumn({ column, count, children, onAdd }) {
    const badge = column.badge === 'Urgente' || column.badge === 'Kudos' ? column.badge : `${count} ${column.badge}`;
    
    return (
        <div className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${column.dot}`} />
                    <h2 className="font-headline-sm text-headline-sm text-primary">{column.title}</h2>
                </div>
                <span className="font-label-sm text-label-sm bg-surface-container text-on-surface-variant px-2 py-0.5 rounded-full">{badge}</span>
            </div>
                {children}
            <button
                type="button"
                onClick={onAdd}
                className="border-2 border-dashed border-outline-variant/70 rounded-xl p-space-md flex flex-col items-center justify-center text-center text-on-surface-variant hover:text-primary hover:border-secondary transition-all group bg-surface-container/50 hover:bg-surface-container min-h-[100px]"
            >
                <div className="w-8 h-8 rounded-full bg-surface-container-highest group-hover:bg-secondary-container group-hover:text-on-secondary-container flex items-center justify-center transition-colors mb-1">
                    <Icon name="add" className="text-[18px]" />
                </div>
                <span className="font-label-md text-label-md font-semibold">Crear nota aquí</span>
            </button>
        </div>
)}
