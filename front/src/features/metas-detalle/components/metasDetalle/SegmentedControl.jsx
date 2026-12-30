export default function SegmentedControl({ options, value, onChange, label }) {
    return (
        <div role="group" aria-label={label} className="inline-flex rounded-lg bg-neutral-100 p-1 text-xs font-medium">
            {options.map((o) => (
                <button
                    key={o.key}
                    type="button"
                    onClick={() => onChange(o.key)}
                    className={`px-3 py-1 rounded-md transition-colors ${
                        value === o.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                    {o.label}
                </button>
            ))}
        </div>
    );
}
