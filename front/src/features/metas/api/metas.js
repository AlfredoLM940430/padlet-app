export const statusFilters = [
    { key: 'all', label: 'Todas' },
    { key: 'in-progress', label: 'En Progreso' },
    { key: 'review', label: 'En Revisión' },
    { key: 'blocked', label: 'Bloqueadas' },
    { key: 'completed', label: 'Cumplidas' },
];

export const owners = [
    'Todos los Responsables',
    'Elena Morales (Ventas)',
    'Carlos Viteri (Producto)',
    'Mariana Ríos (Operaciones)',
    'David Chen (Growth)',
];

export const horizons = ['Este Trimestre (Q2)', 'Mes Actual (Mayo)', 'Plan Anual 2025'];

export const categories = {
    'Crédito': { 
        chip: 'bg-secondary-fixed text-on-secondary-fixed', 
        accent: 'bg-secondary-container', 
        bar: 'bg-secondary-container', 
        hover: 'group-hover:text-secondary' 
    },
    'Captación': { 
        chip: 'bg-indigo-100 text-indigo-900', 
        accent: 'bg-indigo-500', 
        bar: 'bg-indigo-600', 
        hover: 'group-hover:text-indigo-700'
    },
    'Sucursal': { 
        chip: 'bg-primary-fixed text-on-primary-fixed', 
        accent: 'bg-primary', 
        bar: 'bg-primary', 
        hover: 'group-hover:text-secondary' 
    },
    'Cobranza': { 
        chip: 'bg-tertiary-fixed text-on-tertiary-fixed-variant', 
        accent: 'bg-tertiary-fixed-dim', 
        bar: 'bg-on-tertiary-container', 
        hover: 'group-hover:text-primary-container' 
    },
    'Critico': { 
        chip: 'bg-error-container text-on-error-container', 
        accent: 'bg-error', 
        bar: 'bg-error', 
        hover: 'group-hover:text-error',
    },
};

/**
 * metric: { label, current, target, unit } → progreso cuantitativo
 *       | { label, percent }              → progreso porcentual
 * Si `milestones` existe, se muestran como lista de hitos.
 */
export const initialGoals = [
    {
        id: 'g1', status: 'in-progress', category: 'Crédito', horizon: 'En progreso',
        title: 'Avance global cartera de crédito',
        description: 'Enfocado en empresas del sector fintech y logística de la región andina con ticket anual superior a $25k.',
        metric: { label: 'Progreso cuantitativo', current: 21, target: 30, unit: 'cuentas' },
        milestones: [
            { label: 'Tlaltenango', complete: 90 },
            { label: 'Huejucar', complete: 73 },
            { label: 'Colotlán', complete: 69 },
        ],
        remaining: 'Quedan 18 días', tone: 'normal',
        people: ['Elena Morales', 'Andrés Páez'], extraPeople: 1,
    },
    {
        id: 'g2', status: 'in-progress', category: 'Captación', horizon: 'Q2 2025', riskLabel: 'En Riesgo', icon: 'bolt',
        title: 'Avance global captación',
        description: 'Reducir el tiempo a la primera acción de valor de 14 minutos a menos de 4 minutos para nuevos registros.',
        metric: { label: 'Progreso técnico', percent: 42, note: 'Bloqueado por QA' },
        milestones: [
            { label: 'Tlaltenango', complete: 90 },
            { label: 'Huejucar', complete: 73 },
            { label: 'Colotlán', complete: 69 },
        ],
        remaining: 'Quedan 4 días (Crítico)', tone: 'normal',
        people: ['Sofia Valdés', 'Carlos Viteri'],
    },
    {
        id: 'g3', status: 'review', category: 'Sucursal', horizon: 'En Revisión',
        title: 'Avance global nuevos socios',
        description: 'Culminar auditoría externa de seguridad de la información y políticas de cifrado de bases de datos.',
        metric: { label: 'Dictamen de Auditores', percent: 90 },
        milestones: [
            { label: 'Tlaltenango', complete: 90 },
            { label: 'Huejucar', complete: 73 },
            { label: 'Colotlán', complete: 69 },
        ],
        remaining: 'Quedan 9 días', tone: 'normal',
        people: ['Mariana Ríos'],
    },
    {
        id: 'g4', status: 'in-progress', category: 'Cobranza', horizon: 'En Progreso',
        title: 'Avance global cartera vencida',
        description: 'Garantizar que el 100% de los colaboradores de nivel junior y mid cuenten con una sesión quincenal de mentoría técnica.',
        metric: { label: 'Adopción activa', current: 16, target: 20, unit: 'duplas' },
        milestones: [
            { label: 'Tlaltenango', complete: 90 },
            { label: 'Huejucar', complete: 73 },
            { label: 'Colotlán', complete: 69 },
        ],
        remaining: 'Quedan 25 días', tone: 'normal',
        people: ['Laura Domínguez', 'Nicolás Vega'],
    },
    // {
    //   id: 'g5', status: 'in-progress', category: 'Growth & Marketing', horizon: 'En Progreso',
    //   title: 'Cumbre Virtual Anual de Clientes • 1,500 Asistentes',
    //   description: 'Conectar con la comunidad de líderes de negocio y presentar la nueva versión del producto en vivo.',
    //   metric: { label: 'Inscritos confirmados', current: 1120, target: 1500, unit: '' },
    //   milestones: [
    //     { label: 'Confirmar 4 oradores principales internacionales', done: true },
    //     { label: 'Publicar landing page y abrir registro gratuito', done: true },
    //     { label: 'Campaña de re-engagement y patrocinadores', done: false },
    //   ],
    //   remaining: 'Quedan 32 días', tone: 'normal',
    //   people: ['David Chen'],
    // },
];

export const achieved = [
    {
        id: 'c1', when: 'Hace 3 días', title: 'Migración de Servidores a Infraestructura Serverless',
        text: 'Se logró una reducción del 35% en costos operativos de AWS y cero tiempos de inactividad durante la transición.',
        leader: 'Mariana Ríos & Dev Team', badge: { icon: 'celebration', label: 'Badge Desbloqueado' },
    },
    {
        id: 'c2', when: 'Hace 1 semana', title: 'Lanzamiento del Tablón Móvil en versión Beta Privada',
        text: '500 evaluadores activos con una calificación media de 4.8/5 estrellas en feedback de usabilidad y rendimiento.',
        leader: 'Carlos Viteri & UI Team', badge: { icon: 'star', label: 'Premio a la Excelencia' },
    },
];
