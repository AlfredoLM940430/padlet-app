import { Icon } from "../../../components/ui/Icon";
import { useState } from "react";
import { ConfirmationsModal } from "./ConfirmationsModal";

export const Action = ({ action, noticeId, currentUserId, onConfirm, isConfirming, author }) => {

    
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    if (!action?.requiresConfirmation) {
        return (
            <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant">
                <Icon name="info" className="text-[16px]" />
                Informativo
            </span>
        );
    }
    
    const isAuthor = Boolean(currentUserId && author && author === currentUserId);
    
    const confirmedList = action.confirmedBy ?? [];
    
    const alreadyConfirmed = currentUserId
        ? confirmedList.some((user) => (typeof user === "object" ? user.id === currentUserId : user === currentUserId))
        : false;

    return (
        <>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
                <button
                    type="button"
                    disabled={action?.confirmationCount === 0}
                    onClick={() => setIsModalOpen(true)}
                    className={`inline-flex items-center gap-1 font-label-sm text-label-sm transition-colors ${
                        action.confirmationCount > 0
                            ? "text-on-surface-variant hover:text-primary cursor-pointer"
                            : "text-on-surface-variant/60 cursor-default"
                    }`}
                    title={action?.confirmationCount > 0 ? "Ver quiénes confirmaron" : "Sin confirmaciones aún"}
                >
                    <Icon name="group" className="text-[16px]" />
                    {action?.confirmationCount} {action?.confirmationCount === 1 ? "confirmación" : "confirmaciones"}
                </button>

                {!isAuthor && (
                    alreadyConfirmed ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-green-200 text-on-primary-container font-label-sm text-label-sm font-medium">
                            <Icon name="check_circle" className="text-[16px]" />
                            Confirmado
                        </span>
                    ) : (
                        <button
                            type="button"
                            disabled={isConfirming}
                            onClick={() => onConfirm?.(noticeId)}
                            className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm font-medium shadow-sm hover:shadow-md hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
                        >
                            <Icon name="check" className="text-[16px]" />
                            {isConfirming ? "Confirmando..." : "Confirmar"}
                        </button>
                    )
                )}
            </div>

            <ConfirmationsModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                totalCount={action?.confirmationCount}
                names={action.confirmedByName}
            />
        </>
)};