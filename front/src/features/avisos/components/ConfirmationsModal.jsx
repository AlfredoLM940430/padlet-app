import Avatar from "../../../components/ui/Avatar";
import Modal from "../../../components/ui/Modal";

export const ConfirmationsModal = ({ open, onClose, totalCount = 0, names = [] }) => {

    return (
        <Modal
            open={open}
            onClose={onClose}
            icon="fact_check"
            title="Registro de Confirmaciones"
            subtitle={`${totalCount} ${totalCount === 1 ? "persona ha" : "personas han"} confirmado de enterado`}
        >
            <div className="flex flex-col gap-space-md">
                <div className="max-h-72 overflow-y-auto flex flex-col divide-y divide-surface-container-high bg-surface-container-low rounded-lg px-3">
                    {names.length > 0 ? (
                        names.map((user) => (
                            <div key={user} className="py-2.5 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <Avatar name={user} size="md" className="ring-2 ring-surface-container-highest" />
                                    <div className="flex flex-col truncate">
                                        <span className="font-label-md text-label-md text-on-surface truncate">
                                            {user}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="py-6 text-center font-body-sm text-on-surface-variant">
                            No se encontraron coincidencias.
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-end pt-space-sm border-t border-surface-container-high">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors cursor-pointer"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </Modal>
    );
};