import Avatar from "../../../components/ui/Avatar";
import { Icon } from "../../../components/ui/Icon";
import ReactionButton from "../../../components/ui/ReactionButton";
import { colorMap } from "../api/notas";

const iconBtn = 'w-6 h-6 flex items-center justify-center rounded hover:bg-black/10';

export default function NoteCard({ note, onReact, onDelete, onTogglePin, onToggleItem }) {
    const c = colorMap[note.color] ?? colorMap.yellow;

    return (
        <article
            className={`group relative ${c.bg} ${c.text} rounded-xl p-space-md shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 transform ${note.rotate ?? ''}`}
        >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full shadow-sm ${note.pin ?? 'bg-error'}`} />
                <div className="w-1 h-2 bg-on-surface-variant opacity-60" />
            </div>

            <div className="flex items-center justify-between mb-space-xs pt-1">
                <span className={`font-label-sm text-label-sm uppercase tracking-wider font-bold flex items-center gap-1 ${c.tag}`}>
                    {note.tagIcon && <Icon name={note.tagIcon} className="text-[14px]" />}
                    {note.kind === 'reminder' && <Icon name="alarm" className="text-[14px]" />}
                    {note.tag}
                </span>
                <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                    <button type="button" title={note.pinned ? 'Desfijar' : 'Fijar'} onClick={() => onTogglePin(note.id)} className={iconBtn}>
                    <Icon name="push_pin" fill={note.pinned} className="text-[16px]" />
                    </button>
                    <button type="button" title="Archivar" onClick={() => onDelete(note.id)} className={iconBtn}>
                    <Icon name="delete" className="text-[16px]" />
                    </button>
                </div>
            </div>

            {note.kind === 'checklist' ? (
                <ul className="space-y-1.5 mb-space-md font-body-sm text-body-sm text-on-surface">
                    {note.items.map((it, i) => (
                    <li key={it.label} className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={it.done}
                            onChange={() => onToggleItem(note.id, i)}
                            className="w-3.5 h-3.5 rounded accent-primary cursor-pointer"
                        />
                        <span className={it.done ? 'line-through opacity-70' : 'font-medium'}>{it.label}</span>
                    </li>
                    ))}
                </ul>
                ) : (
                <p className="font-body-md text-body-md font-medium text-on-surface leading-snug mb-space-md">{note.body}</p>
            )}

            {note.kind === 'reminder' && note.link && (
                <div className="bg-surface-container-lowest/70 rounded-lg p-2 mb-space-md text-on-surface font-body-sm text-body-sm flex items-center gap-2">
                    <Icon name="link" className="text-secondary text-[16px]" />
                    <span className="truncate">{note.link}</span>
                </div>
            )}

            {note.kind === 'question' && note.replies?.length > 0 && (
                <div className="bg-surface-container-lowest/80 rounded-lg p-2 mb-space-sm">
                    <p className="font-label-sm text-label-sm font-semibold text-primary">💬 Respuestas del equipo:</p>
                    {note.replies.map((r) => (
                        <p key={r.text} className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
                            <strong>{r.author}:</strong> {r.text}
                        </p>
                    ))}
                </div>
            )}

            <div className={`flex items-center justify-between pt-space-xs border-t ${c.divider}`}>
                <div className="flex items-center gap-2">
                    <Avatar name={note.author} size="xs" />
                    <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm font-semibold text-on-surface">{note.author}</span>
                        <span className="font-body-sm text-[10px] text-on-surface-variant">{note.time}</span>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    {note.reactions.map((r, i) => (
                        <ReactionButton key={r.emoji} emoji={r.emoji} count={r.count} onClick={() => onReact(note.id, i)} />
                    ))}
                </div>
            </div>
        </article>
)}
