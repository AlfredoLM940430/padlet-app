import { forwardRef } from "react";
import { colorMap, quickCategories } from "../api/notas";
import { Icon } from "../../../components/ui/Icon";

const QuickComposeDock = forwardRef(function QuickComposeDock({ color, text, onText, category, onCategory, onSubmit }, ref) {
    const c = colorMap[color];
        return (
            <div className="sticky bottom-6 z-40 w-full px-margin pointer-events-none">
                <div className="max-w-4xl mx-auto bg-surface-container-lowest/95 backdrop-blur-md rounded-2xl shadow-xl p-2.5 sm:p-3 pointer-events-auto flex items-center gap-space-sm">
                    <div className={`w-9 h-9 rounded-xl ${c.bg} ${c.text} flex items-center justify-center shrink-0 shadow-sm`}>
                        <Icon name="edit_note" className="text-[20px]" />
                    </div>
                    <input
                        ref={ref}
                        value={text}
                        onChange={(e) => onText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), onSubmit())}
                        placeholder="Escribe una nota rápida y pulsa Enter para clavar al tablón..."
                        className="flex-1 min-w-0 bg-surface-container-low px-4 py-2.5 rounded-xl font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:bg-surface-container transition-all"
                    />
                    <select
                        value={category}
                        onChange={(e) => onCategory(e.target.value)}
                        className="hidden sm:block appearance-none bg-surface-container-low font-label-md text-label-md text-on-surface px-3 py-2.5 rounded-xl cursor-pointer focus:outline-none"
                    >
                        {quickCategories.map((q) => (
                            <option key={q.value} value={q.value}>
                                {q.label}
                            </option>
                        ))}
                    </select>
                    <button
                        type="button"
                        onClick={onSubmit}
                        className="bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary px-4 py-2.5 rounded-xl font-label-md text-label-md flex items-center gap-1.5 transition-all shadow-sm active:scale-95 shrink-0"
                    >
                        <Icon name="push_pin" className="text-[18px]" />
                        <span className="hidden sm:inline">Clavar Nota</span>
                    </button>
                </div>
            </div>
)});

export default QuickComposeDock;
