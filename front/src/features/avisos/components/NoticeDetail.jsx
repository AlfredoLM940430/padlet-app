import { Icon } from "../../../components/ui/Icon";

export default function NoticeDetail({ action, url }) {
    if(!!action.requiresConfirmation && !!url) {
        return (
            <div className="flex flex-col gap-2 p-2 rounded-lg bg-surface-container-low">
                <div className="flex items-center gap-2 min-w-0">
                    <Icon name="how_to_reg" className="text-secondary text-[20px] shrink-0" />
                    <span className="font-body-sm text-body-sm text-on-surface truncate">
                        Requiere acuse de enterado
                    </span>
                </div>
                {url && (
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 min-w-0 group"
                    >
                        <Icon name="link" className="text-secondary text-[20px] shrink-0" />
                        <span className="font-body-sm text-body-sm text-on-surface underline group-hover:opacity-80 truncate">
                            {url}
                        </span>
                    </a>
                )}
            </div>
        );
    } else if(action.requiresConfirmation && !url) {
            return (
                <div className="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low">
                    <Icon name="how_to_reg" className="text-secondary text-[20px]" />
                    <span className="font-body-sm text-body-sm text-on-surface truncate flex-1">Requiere acuse de enterado</span>
                </div>
            );
    } else if (!action.requiresConfirmation && url) {
            return (
                <div className="flex items-center gap-2 p-2 rounded-lg bg-surface-container-low">
                    <Icon name="link" className="text-secondary text-[20px] shrink-0" />
                    <span className="font-body-sm text-body-sm text-on-surface truncate">
                        {url}
                    </span>
                </div>
            );
    }else {
        return (<></>)
    }
}
