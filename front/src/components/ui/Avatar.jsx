const sizes = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-7 h-7 text-[11px]',
    md: 'w-8 h-8 text-[12px]',
};

const initials = (name = '') =>
    name
        .replace(/[^\p{L}\s]/gu, '')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join('');

export default function Avatar({ name, src, size = 'sm', className = '' }) {
    const base = `${sizes[size]} rounded-full shrink-0 object-cover ${className}`;
    if (src) return <img src={src} alt={name} title={name} className={base} />;
    return (
        <span
            title={name}
            className={`${base} bg-primary-container text-on-primary font-label-sm flex items-center justify-center font-bold`}
        >
            {initials(name)}
        </span>
)}
