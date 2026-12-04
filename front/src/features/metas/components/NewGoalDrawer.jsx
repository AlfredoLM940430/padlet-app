import { useState } from "react";
import { categories } from "../api/metas";
import Modal from "../../../components/ui/Modal";
import { Icon } from "../../../components/ui/Icon";

const inputCls =
    'w-full bg-surface-container-low px-3.5 py-2 rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-high transition-colors';
const labelCls = 'block font-label-md text-label-md text-primary mb-1';

const metricTypes = [
    { key: 'percent', label: 'Porcentaje (0-100%)', icon: 'percent' },
    { key: 'number', label: 'Valor Numérico', icon: 'pin' },
    { key: 'tasks', label: 'Lista de Tareas', icon: 'checklist' },
];

const empty = {
    title: '',
    category: Object.keys(categories)[0],
    horizon: 'Q2 2025',
    metricType: 'percent',
    description: '',
    milestones: ['', ''],
    owner: '',
};

export default function NewGoalDrawer({ open, onClose, onSave }) {
    const [form, setForm] = useState(empty);
    const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
    const setMilestone = (i, v) => set('milestones', form.milestones.map((m, j) => (j === i ? v : m)));

    const save = () => {
        if (!form.title.trim()) return;
        onSave(form);
        setForm(empty);
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            variant="drawer"
            icon="add_task"
            title="Crear Nueva Meta"
            footer={
                <>
                <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container font-label-md text-label-md transition-colors">
                Cancelar
                </button>
                <button
                type="button"
                onClick={save}
                disabled={!form.title.trim()}
                className="px-5 py-2 rounded-lg bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary font-label-md text-label-md font-semibold transition-colors shadow-sm flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                <Icon name="check" className="text-[18px]" />
                <span>Publicar Meta en Tablón</span>
                </button>
                </>
            }
        >
            <form onSubmit={(e) => e.preventDefault()} className="space-y-space-md">
                <div>
                    <label className={labelCls}>Título del Objetivo</label>
                    <input value={form.title} onChange={(e) => set('title', e.target.value)} className={inputCls} placeholder="Ej. Aumentar retención de usuarios en un 15%" />
                </div>
                <div className="grid grid-cols-2 gap-space-sm">
                    <div>
                        <label className={labelCls}>Categoría</label>
                        <select value={form.category} onChange={(e) => set('category', e.target.value)} className={inputCls}>
                            {Object.keys(categories).map((c) => (
                                <option key={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className={labelCls}>Horizonte</label>
                        <select value={form.horizon} onChange={(e) => set('horizon', e.target.value)} className={inputCls}>
                            {['Q2 2025', 'Q3 2025', 'Mensual', 'Anual 2025'].map((h) => (
                                <option key={h}>{h}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block font-label-md text-label-md text-primary mb-1.5">Tipo de Métrica de Avance</label>
                    <div className="grid grid-cols-3 gap-2">
                        {metricTypes.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            onClick={() => set('metricType', t.key)}
                            className={`p-2 rounded-lg font-label-sm text-label-sm flex flex-col items-center gap-1 text-center transition-colors ${
                            form.metricType === t.key
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'bg-surface-container-low hover:bg-surface-container-high text-on-surface'
                            }`}
                        >
                            <Icon name={t.icon} className="text-[18px]" />
                            <span>{t.label}</span>
                        </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className={labelCls}>Descripción Breve</label>
                    <textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className={`${inputCls} resize-none`} placeholder="Contexto de la meta, impacto esperado y criterios de éxito..." />
                </div>
                <div>
                    <div className="flex items-center justify-between mb-1">
                        <label className="font-label-md text-label-md text-primary">Hitos Iniciales (Checkpoints)</label>
                        <button type="button" onClick={() => set('milestones', [...form.milestones, ''])} className="text-secondary font-label-sm text-label-sm hover:underline flex items-center gap-0.5">
                            <Icon name="add" className="text-[14px]" /> Agregar Hito
                        </button>
                    </div>
                    <div className="space-y-2">
                        {form.milestones.map((m, i) => (
                            <input key={i} value={m} onChange={(e) => setMilestone(i, e.target.value)} className="w-full bg-surface-container-low px-3 py-1.5 rounded-lg font-body-sm text-body-sm text-on-surface focus:outline-none" placeholder={`Hito ${i + 1}`} />
                        ))}
                    </div>
                </div>
                <div>
                    <label className={labelCls}>Responsables Asignados</label>
                    <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-lg font-body-sm text-body-sm">
                        <Icon name="person_search" className="text-[18px] text-on-surface-variant" />
                        <input value={form.owner} onChange={(e) => set('owner', e.target.value)} className="bg-transparent text-on-surface focus:outline-none w-full" placeholder="Escribe el nombre del colaborador..." />
                    </div>
                </div>
            </form>
        </Modal>
)}
