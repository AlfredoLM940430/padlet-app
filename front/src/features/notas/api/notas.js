export const columns = [
    { key: 'ideas', title: 'Avisos', dot: 'bg-secondary', badge: 'activas', emoji: '💡' },
    { key: 'recordatorios', title: 'Recordatorios del Día', dot: 'bg-error', badge: 'Urgente', emoji: '⏰' },
    { key: 'kudos', title: 'Reconocimientos', dot: 'bg-secondary-container', badge: 'Kudos', emoji: '🎉' },
    { key: 'dudas', title: 'Cumpleaños en Diciembre', dot: 'bg-outline', badge: 'abiertas', emoji: '❓' },
];

export const quickCategories = [
    { value: 'ideas', label: '💡 Ideas' },
    { value: 'recordatorios', label: '⏰ Recordatorios' },
    { value: 'kudos', label: '🎉 Kudos' },
    { value: 'dudas', label: '❓ Dudas' },
];

// Clases completas para que Tailwind las detecte.
export const colorMap = {
    yellow: { bg: 'bg-secondary-fixed', text: 'text-on-secondary-fixed', tag: 'text-secondary', divider: 'border-secondary/20', swatch: 'bg-secondary-fixed', title: 'Amarillo Clásico' },
    mint: { bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed', tag: 'text-on-tertiary-fixed-variant', divider: 'border-tertiary-container/10', swatch: 'bg-tertiary-fixed', title: 'Menta Suave' },
    rose: { bg: 'bg-error-container', text: 'text-on-error-container', tag: 'text-error', divider: 'border-error/15', swatch: 'bg-error-container', title: 'Rosa Empolvado' },
    sky: { bg: 'bg-primary-fixed', text: 'text-on-primary-fixed', tag: 'text-on-primary-fixed-variant', divider: 'border-primary-container/15', swatch: 'bg-primary-fixed', title: 'Celeste Cielo' },
    orange: { bg: 'bg-secondary-container', text: 'text-on-secondary-container', tag: 'text-on-secondary-container', divider: 'border-on-secondary-container/15', swatch: 'bg-secondary-container', title: 'Ámbar Solar' },
};

export const pinColors = ['bg-error', 'bg-secondary-container', 'bg-primary', 'bg-secondary', 'bg-primary-container'];

/**
 * kind: 'text' | 'reminder' | 'checklist' | 'question'
 */
export const initialNotes = [
    {
        id: 'n1', column: 'ideas', color: 'yellow', kind: 'text', tag: 'Mantenimiento', pinned: true, rotate: '-rotate-1', pin: 'bg-error',
        body: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966',
        author: 'Sofía M.', time: 'Hace 25 min', reactions: [{ emoji: '🚀', count: 7 }, { emoji: '💡', count: 4 }],
    },
    {
        id: 'n2', column: 'ideas', color: 'mint', kind: 'text', tag: 'Decoración', rotate: 'rotate-1', pin: 'bg-secondary-container',
        body: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966',
        author: 'Carlos R.', time: 'Hace 2 horas', reactions: [{ emoji: '👍', count: 11 }],
    },
    {
        id: 'n3', column: 'recordatorios', color: 'orange', kind: 'reminder', tag: '16:30', rotate: '-rotate-2', pin: 'bg-primary',
        body: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966',
        author: 'Elena V.', time: 'Hace 1 hora', reactions: [{ emoji: '✅', count: 9 }],
    },
    // {
    //     id: 'n4', column: 'recordatorios', color: 'sky', kind: 'checklist', tag: 'Checklist Cierre', rotate: 'rotate-1', pin: 'bg-error',
    //     items: [
    //         { label: 'Revisión de copys en español', done: true },
    //         { label: 'Comprobar enlaces del App Shell', done: true },
    //         { label: 'Subir build a staging demo', done: false },
    //     ],
    // author: 'Marcos R.', time: 'Hace 3 horas', reactions: [{ emoji: '🙌', count: 3 }],
    // },
    {
        id: 'n5', column: 'kudos', color: 'rose', kind: 'text', tag: '¡Enhorabuena!', tagIcon: 'celebration', rotate: '-rotate-1', pin: 'bg-secondary',
        body: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966',
        author: 'David Ch.', time: 'Ayer a las 19:10', reactions: [{ emoji: '❤️', count: 18 }, { emoji: '👏', count: 14 }],
    },
    {
        id: 'n6', column: 'kudos', color: 'yellow', kind: 'text', tag: 'Café de Bienvenida', rotate: 'rotate-2', pin: 'bg-primary-container',
        body: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966',
        author: 'Valeria T.', time: 'Hace 4 horas', reactions: [{ emoji: '☕', count: 12 }],
    },
    {
        id: 'n7', column: 'dudas', color: 'sky', kind: 'question', tag: 'Cumpleaños de Veronica', tagIcon: 'cake', rotate: '-rotate-1', pin: 'bg-error',
        body: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since 1966',
        // replies: [{ author: 'Carlos', text: 'Habla con Laura en DevOps, ya te habilitó.' }],
        author: '', time: '', reactions: [{ emoji: '❤️', count: 44 }],
    },
];
