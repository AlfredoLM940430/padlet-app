const links = [];
// const links = ['Privacidad', 'Espacios de Trabajo', 'Ayuda'];

export default function Footer() {
    return (
    <footer className="w-full bg-surface-container-low py-space-lg">
        <div className="w-full px-margin flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
            <span>© {new Date().getFullYear()} Tablón Digital Pío XII. Espacio colectivo de trabajo.</span>
            <div className="flex items-center gap-space-md">
                {links.map((l) => (
                    <span key={l} className="hover:text-on-surface transition-colors cursor-pointer">
                        {l}
                    </span>
                ))}
            </div>
        </div>
    </footer>
)}
