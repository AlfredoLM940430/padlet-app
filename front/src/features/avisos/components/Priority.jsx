import { Icon } from "../../../components/ui/Icon";

export const Priority = ({priority, date}) => {
    const fecha = new Date(date).toLocaleDateString('es-MX', {
        timeZone: 'UTC',
    });
    
    if (priority === 'urgent')
        return (
            <span className="font-label-sm text-label-sm text-error font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-error" /> {'Prioridad Alta'}
            </span>
    );

    if (priority === 'event')
        return (
            <span className="font-label-sm text-label-sm text-secondary font-medium flex items-center gap-1">
                <Icon name="event" className="text-[15px]" /> {fecha}
            </span>
        );
    
    return (
        <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
            <Icon name="info" className="text-[15px]" />
        </span>
)}