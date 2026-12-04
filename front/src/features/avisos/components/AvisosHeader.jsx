// import { Icon } from "../../../components/ui/Icon";

import { Icon } from "../../../components/ui/Icon";

export default function AvisosHeader({ onNew }) {
    return (
    <div className="w-full px-margin py-space-md flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-low">
        <div className="flex flex-col gap-space-xs">
            <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                    Canal Institucional
                </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Directrices organizacionales, normativas corporativas, alertas de ciberseguridad y convocatorias mandatorias.
            </p>
        </div>
        <div className="flex items-center gap-space-md shrink-0">
            <button
                type="button"
                onClick={onNew}
                className="flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200"
            >
                <Icon name="campaign" className="text-[20px]" />
                <span>Nuevo Comunicado Oficial</span>
            </button>
        </div>
    </div>
)}
