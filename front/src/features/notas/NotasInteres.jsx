import { useMemo, useRef, useState } from "react";
import { columns, initialNotes, pinColors } from "./api/notas";
import NotesToolbar from "./components/NotesToolbar";
import NotesFilterPills from "./components/NotesFilterPills";
import NoteColumn from "./components/NoteColumn";
import NoteCard from "./components/NoteCard";
import QuickComposeDock from "./components/QuickComposeDock";

const tilts = ['-rotate-2', '-rotate-1', 'rotate-1', 'rotate-2'];

export default function NotasInteres() {
    const [notes, setNotes] = useState(initialNotes);
    const [filter, setFilter] = useState('all');
    const [layout, setLayout] = useState('lanes');
    const [color, setColor] = useState('yellow');
    const [text, setText] = useState('');
    const [category, setCategory] = useState('ideas');
    const inputRef = useRef(null);

    const counts = useMemo(() => {
        const c = {};
        notes.forEach((n) => (c[n.column] = (c[n.column] ?? 0) + 1));
        return c;
    }, [notes]);

    const focusCompose = (col) => {
        if (col) setCategory(col);
        inputRef.current?.focus();
    };

    const addNote = () => {
        const body = text.trim();
        if (!body) return;
        const cat = columns.find((c) => c.key === category);
        setNotes((prev) => [
            {
                id: `n${Date.now()}`,
                column: category,
                color,
                kind: 'text',
                tag: `#${cat.title}`,
                rotate: tilts[Math.floor(Math.random() * tilts.length)],
                pin: pinColors[Math.floor(Math.random() * pinColors.length)],
                body,
                author: 'Tú',
                time: 'Ahora mismo',
                reactions: [{ emoji: '👍', count: 1 }],
            },
            ...prev,
        ]);
        setText('');
        inputRef.current?.blur();
    };

    const update = (id, fn) => setNotes((prev) => prev.map((n) => (n.id === id ? fn(n) : n)));
    const react = (id, i) =>
        update(id, (n) => ({ ...n, reactions: n.reactions.map((r, j) => (j === i ? { ...r, count: r.count + 1 } : r)) }));
    const remove = (id) => setNotes((prev) => prev.filter((n) => n.id !== id));
    const togglePin = (id) => update(id, (n) => ({ ...n, pinned: !n.pinned }));
    const toggleItem = (id, idx) =>
        update(id, (n) => ({ ...n, items: n.items.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)) }));

    const visibleNotes = filter === 'all' ? notes : notes.filter((n) => n.column === filter);
    const noteProps = { onReact: react, onDelete: remove, onTogglePin: togglePin, onToggleItem: toggleItem };

    return (
        <div className="flex flex-col w-full">
            <NotesToolbar color={color} onColor={setColor} layout={layout} onLayout={setLayout} onCompose={() => focusCompose()} />
            <NotesFilterPills active={filter} onChange={setFilter} counts={counts} total={notes.length} />

            <section className="w-full px-margin py-space-sm mb-space-xl">
                <div className="w-full min-h-[720px] bg-surface-container-low rounded-2xl p-space-lg relative overflow-hidden shadow-inner">
                    <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#c4c6cc_1px,transparent_1px)] [background-size:24px_24px]" />

                    {layout === 'lanes' ? (
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-lg">
                            {columns
                                .filter((c) => filter === 'all' || filter === c.key)
                                .map((col) => (
                            <NoteColumn key={col.key} column={col} count={counts[col.key] ?? 0} onAdd={() => focusCompose(col.key)}>
                                {notes
                                    .filter((n) => n.column === col.key)
                                    .map((n) => (
                                <NoteCard key={n.id} note={n} {...noteProps} />
                                ))}
                            </NoteColumn>
                            ))}
                        </div>
                        ) : (
                        <div className="relative z-10 columns-1 md:columns-2 xl:columns-4 gap-space-lg [&>*]:mb-space-lg [&>*]:break-inside-avoid">
                            {visibleNotes.map((n) => (
                                <NoteCard key={n.id} note={n} {...noteProps} />
                            ))}
                        </div>
                    )}

                    {visibleNotes.length === 0 && (
                    <p className="relative z-10 text-center text-on-surface-variant font-body-md py-space-xl">No hay notas en esta categoría.</p>
                    )}
                </div>
            </section>

            <QuickComposeDock
                ref={inputRef}
                color={color}
                text={text}
                onText={setText}
                category={category}
                onCategory={setCategory}
                onSubmit={addNote}
            />
        </div>
)}
