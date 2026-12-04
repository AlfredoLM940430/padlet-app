import { useMemo, useState } from "react";
import { achieved, horizons, initialGoals, owners } from "./api/metas";
import { Icon } from "../../components/ui/Icon";
import GoalCard from "./components/GoalCard";
import AchievedGoals from "./components/AchievedGoals";
import NewGoalDrawer from "./components/NewGoalDrawer";

export default function MetasObjetivos() {
    const [goals, setGoals] = useState(initialGoals);
    const [status, setStatus] = useState('all');
    const [owner, setOwner] = useState(owners[0]);
    const [horizon, setHorizon] = useState(horizons[0]);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const counts = useMemo(() => {
        const c = { all: goals.length };
        goals.forEach((g) => (c[g.status] = (c[g.status] ?? 0) + 1));
        return c;
    }, [goals]);

    const visible = useMemo(() => {
        const ownerName = owner.split(' (')[0];
        return goals.filter(
        (g) =>
        (status === 'all' || g.status === status) &&
        (owner === owners[0] || g.people.includes(ownerName))
        );
    }, [goals, status, owner]);

    const atRisk = goals.filter((g) => g.tone === 'critical').length;

    const toggleMilestone = (goalId, idx) =>
        setGoals((prev) =>
            prev.map((g) =>
            g.id === goalId
            ? { ...g, milestones: g.milestones.map((m, i) => (i === idx ? { ...m, done: !m.done } : m)) }
            : g
        ));

    const saveGoal = (form) => {
        setGoals((prev) => [
            ...prev,
            {
                id: `g${Date.now()}`,
                status: 'in-progress',
                category: form.category,
                horizon: form.horizon,
                title: form.title.trim(),
                description: form.description.trim() || 'Sin descripción.',
                metric: { label: 'Progreso', percent: 0 },
                milestones: form.milestones.filter((m) => m.trim()).map((label) => ({ label, done: false })),
                remaining: 'Nueva meta',
                tone: 'normal',
                people: form.owner.trim() ? [form.owner.trim()] : ['Tú'],
            },
        ]);
        setDrawerOpen(false);
    };
    
    return (
        <div className="flex flex-col w-full">
            <div className="w-full px-margin py-space-md space-y-space-lg">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                    <div>
                        <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">Metas & Objetivos del mes de Diciembre 2027</h1>
                    </div>
                    <div className="flex items-center gap-space-sm self-start md:self-auto">
                        <button type="button" className="flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md px-3.5 py-2 rounded-lg transition-colors shadow-sm">
                            <Icon name="file_download" className="text-[18px]" />
                            <span className="hidden sm:inline">Exportar Reporte</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter">
                    {visible.map((g) => (
                        <GoalCard key={g.id} goal={g} onToggleMilestone={toggleMilestone} />
                    ))}
                    {/* <NewGoalCard onClick={() => setDrawerOpen(true)} /> */}
                </div>

                <AchievedGoals items={achieved} />
            </div>

            <NewGoalDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSave={saveGoal} />
        </div>
)}
