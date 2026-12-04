/**
 * Chip/píldora de filtro reutilizable.
 * variant: 'solid' (fondo blanco al estar inactivo), 'muted' (fondo gris al estar inactivo)
 */
export default function FilterChip({ active, onClick, children, variant = 'muted', className = '' }) {
    const inactive =
        variant === 'solid'
        ? 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-high'
        : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high';
    
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-colors whitespace-nowrap ${
            active ? 'bg-primary text-on-primary shadow-sm' : inactive
            } ${className}`}
        >
            {children}
        </button>
)}
