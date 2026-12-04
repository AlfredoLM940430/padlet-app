export default function ProgressBar({ value, barClass = 'bg-primary', height = 'h-2', trackClass = 'bg-surface-container-highest' }) {
    return (
    <div className={`w-full ${trackClass} ${height} rounded-full overflow-hidden`}>
        <div
            className={`${barClass} h-full rounded-full transition-all duration-500`}
            style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
    </div>
)}
