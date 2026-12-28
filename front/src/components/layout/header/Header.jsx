import { NavLink } from "react-router";
import { Icon } from "../../ui/Icon";
import { UserMenu } from "./components/UserMenu";

const tabs = [
    { to: '/avisos', label: 'Avisos Oficiales' },
    { to: '/metas-detalle', label: 'Metas & Objetivos' },
    { to: '/notas', label: 'Notas de interés' },
    { to: '/configuracion', label: 'Configuración' },
];

const tabClass = ({ isActive }) =>
    `whitespace-nowrap h-full flex items-center transition-colors font-label-md text-label-md ${
    isActive
        ? 'text-primary font-bold shadow-[inset_0_-2px_0_0_#1e2a38]'
        : 'text-on-surface-variant hover:text-on-surface'
}`;


export default function Header() {

    return (
        <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <div className="h-28 w-full px-margin flex flex-col justify-between pt-3 pb-0">
                <div className="flex items-center justify-between gap-space-md">
                    <div className="flex items-center gap-space-lg flex-1">
                        <div className="flex items-center gap-space-sm">
                            <div className="w-50 h-15 flex items-center justify-center p-2">
                                <img
                                    src="/logo-caja-pio.png"
                                    alt="Logo Tablón Digital Pío"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-space-sm">
                        <UserMenu/>
                    </div>
                </div>
                <nav className="flex items-center gap-space-lg overflow-x-auto h-11">
                    {tabs.map((t) => (
                        <NavLink key={t.to} to={t.to} end={t.end} className={tabClass}>
                            {t.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
)}
