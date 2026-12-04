export default function ReactionButton({ emoji, count, onClick, className = '' }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex items-center gap-1 bg-surface-container-lowest/80 hover:bg-surface-container-lowest px-2 py-0.5 rounded-full font-label-sm text-label-sm text-on-surface shadow-sm transition-transform active:scale-90 ${className}`}
        >
            <span>{emoji}</span>
            <span>{count}</span>
        </button>
)}
