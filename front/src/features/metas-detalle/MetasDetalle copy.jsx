// import { Icon } from "../../../../components/ui/Icon";

import { Icon } from "../../components/ui/Icon";

const legendRules = [
{ dot: 'bg-tertiary-fixed-dim', label: 'Meta lograda (≥90%)' },
{ dot: 'bg-secondary-fixed-dim', label: 'En progreso (70-89%)' },
{ dot: 'bg-error-container', label: 'Crítico (<70% / >3.0%)' },
];

const OK = { bar: 'bg-tertiary-fixed-dim', pct: 'text-on-tertiary-fixed-variant' };
const WARN = { bar: 'bg-secondary-container', pct: 'text-secondary' };
const ERROR = { bar: 'bg-error', pct: 'text-error' };

const branches = [
{
id: 'centro',
card: 'shadow-md',
accent: 'bg-gradient-to-r from-secondary to-tertiary-fixed-dim',
zone: 'Colotlán',
name: 'Sucursal Matriz',
titleIcon: { name: 'star', fill: true, cls: 'text-secondary' },
badge: { icon: 'emoji_events', cls: 'bg-secondary-fixed text-on-secondary-fixed font-bold shadow-sm', text: 'GANA BONO' },
box: {
wrap: 'bg-tertiary-fixed/20 items-center',
icon: 'verified',
iconCls: 'text-on-tertiary-fixed-variant text-[24px]',
titleCls: 'text-on-tertiary-fixed-variant',
title: 'Acreedora a Bono Q2',
text: '100% de metas superadas y riesgo crediticio controlado.',
},
metrics: [
{ label: 'Captación', pct: '102.7%', detail: '($1.85M / $1.80M)', tone: OK, width: '100%', left: '✓ Superada por $50,000', leftCls: 'text-on-tertiary-fixed-variant font-medium', right: 'Por cumplir: $0' },
{ label: 'Colocación de Crédito', pct: '104.3%', detail: '($2.40M / $2.30M)', tone: OK, width: '100%', left: '✓ Superada por $100,000', leftCls: 'text-on-tertiary-fixed-variant font-medium', right: 'Por cumplir: $0' },
{ label: 'Nuevos Socios', pct: '103.5%', detail: '(145 / 140)', tone: OK, width: '100%', left: '✓ 5 socios excedentes', leftCls: 'text-on-tertiary-fixed-variant font-medium', right: 'Por cumplir: 0' },
],
mora: {
wrap: 'bg-surface-container-low',
labelCls: 'text-on-surface-variant',
badge: { cls: 'text-on-tertiary-fixed-variant bg-tertiary-fixed/40', icon: 'check_circle', text: 'Saludable' },
value: '2.1%',
valueCls: 'text-primary',
note: 'Tope: 3.0% (Margen: 0.9%)',
noteCls: 'text-on-surface-variant',
barCls: 'bg-tertiary-fixed-dim',
width: '70%',
},
footer: { label: 'Diagnostico:', value: '100% Calificada', valueCls: 'text-on-tertiary-fixed-variant', cta: 'Ver Auditoría de Sucursal', ctaIcon: 'arrow_forward' },
},
{
id: 'norte',
card: 'shadow-sm',
accent: 'bg-error',
zone: 'Tlaltenango',
name: 'Sucursal Tlaltenango',
titleIcon: { name: 'warning', fill: false, cls: 'text-error' },
badge: { icon: 'pending', cls: 'bg-error-container text-on-error-container font-semibold', text: 'NO CALIFICA' },
box: {
wrap: 'bg-error-container/40 items-start',
icon: 'error_outline',
iconCls: 'text-error text-[22px] shrink-0 mt-0.5',
titleCls: 'text-on-error-container',
title: 'Requiere Plan de Recuperación',
text: 'Exceso de mora (+0.4%) y faltante de $150k en captación.',
},
metrics: [
{ label: 'Captación', pct: '76.0%', detail: '($1.12M / $1.50M)', tone: WARN, width: '76%', left: 'Avance: 76.0%', leftCls: 'text-secondary font-medium', right: 'Por cumplir: $380,000', rightCls: 'text-error font-medium' },
{ label: 'Colocación de Crédito', pct: '86.5%', detail: '($1.72M / $2.00M)', tone: WARN, width: '86%', left: 'Avance: 86.5%', leftCls: 'text-secondary font-medium', right: 'Por cumplir: $0' },
{ label: 'Nuevos Socios', pct: '62.0%', detail: '(74 / 120)', tone: WARN, width: '62%', left: 'Avance: 62%', right: 'Faltan: 46 socios', rightCls: 'text-error font-medium' },
],
mora: {
wrap: 'bg-error-container/20',
labelCls: 'text-error font-semibold',
badge: { cls: 'text-on-error-container bg-error-container', icon: 'dangerous', text: 'Exceso de Mora' },
value: '3.4%',
valueCls: 'text-error',
note: 'Tope: 3.0% (Exceso: +0.4%)',
noteCls: 'text-error',
barCls: 'bg-error',
width: '100%',
},
footer: { label: 'Diagnóstico:', value: 'Bloqueado', valueCls: 'text-error', cta: 'Gestionar Plan de Choque', ctaIcon: 'troubleshoot' },
},
{
id: 'sur',
card: 'shadow-sm',
accent: 'bg-secondary-container',
zone: 'Huejucar',
name: 'Sucursal Huejucar',
titleIcon: { name: 'trending_up', fill: false, cls: 'text-secondary' },
badge: { icon: 'sync', cls: 'bg-secondary-fixed/50 text-on-secondary-container font-semibold', text: 'CERCA (98% GLOBAL)' },
box: {
wrap: 'bg-secondary-fixed/20 items-start',
icon: 'flag',
iconCls: 'text-secondary text-[22px] shrink-0 mt-0.5',
titleCls: 'text-secondary',
title: 'A solo pasos de calificar',
text: 'Resta solo $20k en Captación y $20k en Crédito.',
},
metrics: [
{ label: 'Captación', pct: '46.0%', detail: '($0.552M / $1.20M)', tone: ERROR, width: '46%', left: 'Requiere plan', leftCls: 'text-error font-medium', right: 'Por cumplir: $648K', rightCls: 'text-error font-bold' },
{ label: 'Colocación de Crédito', pct: '98.7%', detail: '($1.58M / $1.60M)', tone: WARN, width: '98.7%', left: 'Muy cerca de cumplir', leftCls: 'text-secondary font-medium', right: 'Por cumplir: $20,000', rightCls: 'text-secondary font-bold' },
{ label: 'Nuevos Socios', pct: '105.5%', detail: '(95 / 90)', tone: OK, width: '100%', left: '✓ Superada (+5 socios)', leftCls: 'text-on-tertiary-fixed-variant font-medium', right: 'Por cumplir: 0' },
],
mora: {
wrap: 'bg-surface-container-low',
labelCls: 'text-on-surface-variant',
badge: { cls: 'text-on-tertiary-fixed-variant bg-tertiary-fixed/40', icon: 'check_circle', text: 'Cumple' },
value: '2.5%',
valueCls: 'text-primary',
note: 'Tope: 3.0% (Margen: 0.5%)',
noteCls: 'text-on-surface-variant',
barCls: 'bg-tertiary-fixed-dim',
width: '83%',
},
footer: { label: 'Diagnostico:', value: '$40,000 monto total', valueCls: 'text-secondary', cta: 'Impulsar Cierre de Mes', ctaIcon: 'bolt' },
},
];

/* ------------------------------ UI ------------------------------ */

function Kpi({ title, icon, iconCls, children, footer }) {
    return (
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{title}</span>
                <Icon name={icon} className={`text-[20px] ${iconCls}`} />
            </div>
            {children}
            <div className="mt-space-sm pt-space-xs flex justify-between font-body-sm text-body-sm text-on-surface-variant">{footer}</div>
        </div>
)}

function Metric({ m }) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between items-baseline font-body-sm text-body-sm">
            <span className="font-medium text-primary">{m.label}</span>
            <div className="flex items-center gap-1.5">
                <span className={`font-bold font-label-md text-label-md ${m.tone.pct}`}>{m.pct}</span>
                <span className="text-on-surface-variant">{m.detail}</span>
            </div>
            </div>
            <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
                <div className={`${m.tone.bar} h-full rounded-full`} style={{ width: m.width }} />
            </div>
            <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span className={m.leftCls}>{m.left}</span>
                <span className={m.rightCls}>{m.right}</span>
            </div>
        </div>
)}

function BranchCard({ b }) {
    return (
        <div
        className={`bg-surface-container-lowest rounded-xl ${b.card} p-space-md flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 relative overflow-hidden`}>
            <div className={`absolute top-0 left-0 right-0 h-1.5 ${b.accent}`} />
                <div>
                <div className="flex items-start justify-between gap-2 pt-1 pb-space-sm">
                    <div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{b.zone}</span>
                        <h3 className="font-headline-sm text-headline-sm text-primary font-bold flex items-center gap-1.5 mt-0.5">
                            {b.name}
                            <Icon name={b.titleIcon.name} fill={b.titleIcon.fill} className={`text-[18px] ${b.titleIcon.cls}`} />
                        </h3>
                    </div>
                    <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label-md text-label-md ${b.badge.cls}`}>
                        <Icon name={b.badge.icon} className="text-[16px]" />
                        <span>{b.badge.text}</span>
                    </div>
                </div>

                <div className={`${b.box.wrap} p-2.5 rounded-lg mb-space-md flex gap-2.5`}>
                    <Icon name={b.box.icon} className={b.box.iconCls} />
                    <div>
                        <span className={`font-label-md text-label-md font-bold block ${b.box.titleCls}`}>{b.box.title}</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">{b.box.text}</span>
                    </div>
                </div>

                <div className="space-y-space-md">
                    {b.metrics.map((m) => (
                        <Metric key={m.label} m={m} />
                    ))}

                    <div className={`p-3 rounded-lg space-y-2 ${b.mora.wrap}`}>
                        <div className="flex justify-between items-center">
                            <span className={`font-label-sm text-label-sm uppercase tracking-wide ${b.mora.labelCls}`}>Cartera Vencida</span>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-label-sm text-label-sm font-semibold ${b.mora.badge.cls}`}>
                                <Icon name={b.mora.badge.icon} className="text-[13px]" /> {b.mora.badge.text}
                            </span>
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className={`font-headline-sm text-headline-sm font-bold ${b.mora.valueCls}`}>{b.mora.value}</span>
                            <span className={`font-body-sm text-body-sm ${b.mora.noteCls}`}>{b.mora.note}</span>
                        </div>
                        <div className="w-full bg-surface-container-highest h-2 rounded-full relative overflow-hidden">
                            <div className={`${b.mora.barCls} h-full rounded-full`} style={{ width: b.mora.width }} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-space-md pt-space-sm flex flex-col gap-space-xs">
                <div className="flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                    <span className="font-medium text-primary">{b.footer.label}</span>
                    <span className={`font-semibold ${b.footer.valueCls}`}>{b.footer.value}</span>
                </div>
            </div>
        </div>
)}

/* ---------------------------- Página ---------------------------- */
export default function MetasDetalle() {
    return (
        <div className="flex flex-col w-full">
            <div className="px-margin py-space-lg flex flex-col gap-space-lg max-w-[1440px] mx-auto w-full">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-space-xs">
                    <div className="space-y-space-xs max-w-3xl">
                        <div className="flex items-center gap-space-xs">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/30 text-on-secondary-container font-label-sm text-label-sm uppercase tracking-wider">
                                <Icon name="verified" className="text-[14px]" />
                                Auditoría de Cierre Comercial
                            </span>
                            <span className="font-body-sm text-body-sm text-on-surface-variant/80">• Ciclo Diciembre 2026</span>
                        </div>
                        <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                            Tablero de Rendimiento &amp; Cumplimiento por Sucursal
                        </h1>
                    </div>
                    <div className="flex flex-wrap items-center gap-space-sm">
                        <button type="button" className="flex items-center gap-1.5 bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md px-3.5 py-2 rounded-lg transition-colors shadow-sm">
                            <Icon name="info" className="text-[18px] text-secondary" />
                            <span>Criterios del Bono</span>
                        </button>

                        {/* <button type="button" className="flex items-center gap-1.5 bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-4 py-2 rounded-lg transition-all shadow-sm active:scale-95">
                            <Icon name="download" className="text-[18px]" />
                            <span>Descargar Informe</span>
                        </button> */}
                    </div>
                </div>

                {/* Criterios del bono */}
                <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm">
                    <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-secondary-fixed/30 blur-2xl pointer-events-none" />
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md relative z-10">
                        <div className="flex items-start gap-space-sm">
                            <div className="w-10 h-10 rounded-lg bg-secondary-container/40 flex items-center justify-center text-on-secondary-container shrink-0 mt-0.5">
                                <Icon name="policy" className="text-[22px]" />
                            </div>
                            <div>
                                <span className="font-label-md text-label-md text-primary font-semibold block">
                                    Criterios de bono
                                </span>
                                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966.
                                </p>
                            </div>
                        </div>
                    <div className="flex items-center gap-space-md shrink-0 pl-12 md:pl-0">
                        {legendRules.map((l) => (
                        <div key={l.label} className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${l.dot}`} />
                            <span className="font-body-sm text-body-sm text-on-surface-variant">{l.label}</span>
                        </div>
                        ))}
                    </div>
                    </div>
                </div>

                {/* KPIs globales */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
                    <Kpi
                        title="Captación Red Total"
                        icon="savings"
                        iconCls="text-secondary"
                        footer={
                            <>
                                <span>Meta: $4,500,000</span>
                                <span className="text-error font-medium">Resta: $120,000</span>
                            </>
                        }
                    >
                        <div className="mt-space-sm">
                            <div className="flex items-baseline justify-between">
                                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold">$4,380,000</span>
                                <span className="font-label-md text-label-md text-secondary font-bold">97.3%</span>
                            </div>
                            <div className="w-full bg-surface-container-high h-2 rounded-full mt-2 overflow-hidden">
                                <div className="bg-secondary h-full rounded-full transition-all duration-500" style={{ width: '97.3%' }} />
                            </div>
                        </div>
                    </Kpi>

                    <Kpi
                        title="Colocación Crediticia"
                        icon="payments"
                        iconCls="text-on-tertiary-container"
                        footer={
                            <>
                                <span>Meta: $5,900,000</span>
                                <span className="text-on-tertiary-fixed-variant font-medium">+ $130,000 excedente</span>
                            </>
                        }
                    >
                        <div className="mt-space-sm">
                            <div className="flex items-baseline justify-between">
                                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold">$6,030,000</span>
                                <span className="font-label-md text-label-md text-on-tertiary-fixed-variant font-bold">102.2%</span>
                            </div>
                            <div className="w-full bg-surface-container-high h-2 rounded-full mt-2 overflow-hidden">
                                <div className="bg-tertiary-fixed-dim h-full rounded-full transition-all duration-500" style={{ width: '100%' }} />
                            </div>
                        </div>
                    </Kpi>

                    <Kpi
                        title="Nuevos Socios"
                        icon="group"
                        iconCls="text-error"
                        footer={
                            <>
                                <span>Meta: 354</span>
                                <span className="text-error font-medium">Restan: 195 socios</span>
                            </>
                        }
                    >
                        <div className="mt-space-sm">
                            <div className="flex items-baseline justify-between">
                                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold">159</span>
                                <span className="font-label-md text-label-md text-on-tertiary-fixed-variant font-bold">45.2%</span>
                            </div>
                            <div className="w-full bg-surface-container-high h-2 rounded-full mt-2 overflow-hidden">
                                <div className={`${ERROR.bar} h-full rounded-full transition-all duration-500`} style={{ width: '45%' }} />
                            </div>
                        </div>
                    </Kpi>

                    <Kpi
                        title="Cartera Vencida Promedio"
                        icon="shield"
                        iconCls="text-primary"
                        footer={
                            <>
                                <span className="text-on-tertiary-fixed-variant font-medium">Margen Seguro: 0.33%</span>
                                <span className="font-medium text-primary">Nivel Aceptable</span>
                            </>
                        }
                    >
                        <div className="mt-space-sm">
                            <div className="flex items-baseline justify-between">
                            <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-bold">2.67%</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Tope 3.0%</span>
                            </div>
                            <div className="w-full bg-surface-container-high h-2 rounded-full mt-2 relative">
                                <div className="bg-primary-container h-full rounded-full" style={{ width: '89%' }} />
                                <div className="absolute top-0 bottom-0 left-[100%] w-0.5 bg-error -translate-x-full" />
                            </div>
                        </div>
                    </Kpi>
                </div>

                {/* Tarjetas por sucursal */}
                <div className="flex flex-col gap-space-sm mt-space-xs">
                    <div className="flex items-center justify-between">
                        <h2 className="font-headline-md text-headline-md text-primary">Análisis Detallado por Sede Operativa</h2>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                            Indicadores actualizados con corte al día corriente
                        </span>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-md items-start">
                        {branches.map((b) => (
                            <BranchCard key={b.id} b={b} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
)}
