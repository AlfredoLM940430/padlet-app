import { useEffect, useState } from "react";
import Modal from "../../../components/ui/Modal";

const inputCls =
    'w-full bg-surface-container-low text-on-surface p-2.5 rounded-lg font-body-md text-body-md focus:outline-none focus:bg-surface-container-high transition-colors';
const labelCls = 'font-label-md text-label-md text-primary';

export default function EditNoticeModal({ open, onClose, onSubmit, notice }) {

    const toForm = (notice) => ({
        title: notice?.title ?? '',
        dept: notice?.dept ?? 'rrhh',
        urgency: notice?.urgency ?? 'normal',
        meta: notice?.meta ?? '',
        body: notice?.body ?? '',
        expires: notice?.expires ? notice.expires.slice(0, 10) : '',
        acuse: Boolean(notice?.action?.requiresConfirmation),
        pin: Boolean(notice?.pin),
        hasLink: Boolean(notice?.linkUrl),
        linkUrl: notice?.linkUrl ?? '',
    });
    
    const [form, setForm] = useState(() => toForm(notice));

    useEffect(() => {
        if (open) setForm(toForm(notice));
    }, [notice, open]);

    const set = (k) => (e) => {
        const isCheckbox = e.target.type === 'checkbox';
        const val = isCheckbox ? e.target.checked : e.target.value;

        setForm((prev) => ({
            ...prev,
            [k]: val,
            ...(k === 'hasLink' && !val ? { linkUrl: '' } : {}),
            ...(k === 'urgency' && val === 'normal' ? { pin: false } : {}),
        }));
    };

    const submit = (e) => {
        e.preventDefault();
        const payload = {
            ...form,
            pin: form.urgency !== 'normal' ? form.pin : false,
            linkUrl: form.hasLink ? form.linkUrl.trim() : '',
        };
        onSubmit(payload, notice._id);
        //setForm(empty);
    };

    const año = new Date().getFullYear();

    const checkboxOptions = [
        ['acuse', 'Exigir Acuse de Recibo ("Marcar como Enterado") a todos los colaboradores'],
        ...(form.urgency !== 'normal' ? [['pin', 'Fijar en la parte superior']] : []),
        ['hasLink', 'Agregar enlace de referencia (URL)'],
    ];

    return (
        <Modal open={open} onClose={onClose} icon="campaign" title="Emitir Comunicado Oficial" subtitle="Publicación formal en el tablón corporativo">
            <form onSubmit={submit} className="flex flex-col gap-space-md">
                <div className="flex flex-col gap-1.5">
                    <label className={labelCls}>Título del Comunicado</label>
                    <input
                        required
                        value={form.title}
                        onChange={set('title')}
                        className={inputCls}
                        placeholder={`Ej. Protocolo de Contingencia Climatológica ${año}`}
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                    <div className="flex flex-col gap-1.5">
                        <label className={labelCls}>Departamento Emisor</label>
                        <select value={form.dept} onChange={set('dept')} className={inputCls}>
                            <option value="rrhh">Recursos Humanos</option>
                            <option value="direccion">Dirección General</option>
                            <option value="ti">Tecnologías de la Información</option>
                        </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className={labelCls}>Nivel de Prioridad</label>
                        <select value={form.urgency} onChange={set('urgency')} className={inputCls}>
                            <option value="normal">Informativo Normal</option>
                            <option value="urgent">Urgente / Prioridad Máxima</option>
                            <option value="event">Convocatoria a Evento</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                    <div className="flex flex-col gap-1.5">
                        <label className={labelCls}>Número o Folio de Referencia</label>
                        <input
                            value={form.meta}
                            onChange={set('meta')}
                            className={inputCls}
                            placeholder={`CIR-${año}-XXX`}
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className={labelCls}>Fecha de Expiración Automática</label>
                        <input
                            type="date"
                            value={form.expires}
                            onChange={set('expires')}
                            className={inputCls}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className={labelCls}>Cuerpo del Comunicado</label>
                    <textarea
                        required
                        rows={4}
                        value={form.body}
                        onChange={set('body')}
                        className={inputCls}
                        placeholder="Redacte el texto oficial, instrucciones, horarios y contactos directos..."
                    />
                </div>

                <div className="flex flex-col gap-2 p-3 bg-surface-container-low rounded-lg">
                    {checkboxOptions.map(([k, label]) => (
                        <label key={k} className="flex items-center gap-2.5 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={Boolean(form[k])}
                                onChange={set(k)}
                                className="w-4 h-4 rounded accent-primary cursor-pointer"
                            />
                            <span className="font-label-md text-label-md text-on-surface">{label}</span>
                        </label>
                    ))}

                    {form.hasLink && (
                        <div className="flex flex-col gap-1.5 pt-2 mt-1 border-t border-surface-container-high">
                            <label htmlFor="notice-link-url" className={labelCls}>URL del Enlace</label>
                            <input
                                id="notice-link-url"
                                type="url"
                                required={form.hasLink}
                                value={form.linkUrl}
                                onChange={set('linkUrl')}
                                className={inputCls}
                                placeholder="https://intranet.empresa.com/documento"
                            />
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-end gap-space-sm pt-space-sm border-t border-surface-container-high">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="px-5 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md shadow-sm transition-colors"
                    >
                        Editar Circular Oficial
                    </button>
                </div>
            </form>
        </Modal>
    );
}