import { useEffect } from "react";
import { Icon } from "./Icon";

export default function Modal({ open, onClose, title, subtitle, icon, variant = 'center', footer, children }) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    if (!open) return null;

    const isDrawer = variant === 'drawer';

    return (
        <div
            className={`fixed inset-0 z-[60] bg-primary/40 backdrop-blur-sm flex ${
            isDrawer ? 'items-center justify-end' : 'items-center justify-center p-4'
            }`}
            onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                role="dialog"
                aria-modal="true"
                className={`bg-surface-container-lowest shadow-2xl flex flex-col overflow-y-auto ${
                isDrawer ? 'w-full max-w-lg h-full p-space-lg' : 'rounded-xl max-w-2xl w-full p-space-lg max-h-[90vh] gap-space-md'
                }`}
            >
                <div className="flex items-center justify-between border-b border-surface-container-high pb-space-sm">
                    <div className="flex items-center gap-2">
                        {icon && (
                            <div className="w-9 h-9 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center">
                                <Icon name={icon} className="text-[20px]" />
                            </div>
                        )}
                        <div>
                            <h3 className="font-headline-sm text-headline-sm text-primary">{title}</h3>
                            {subtitle && <p className="font-body-sm text-body-sm text-on-surface-variant">{subtitle}</p>}
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar"
                        className="text-on-surface-variant hover:text-on-surface p-1 rounded-lg hover:bg-surface-container transition-colors"
                    >
                        <Icon name="close" className="text-[22px]" />
                    </button>
                </div>
                <div className={isDrawer ? 'flex-1 mt-space-md' : ''}>{children}</div>
                {footer && (
                    <div className="pt-space-sm border-t border-surface-container-high flex items-center justify-end gap-space-sm">
                        {footer}
                    </div>
                )}
            </div>
        </div>
)}
