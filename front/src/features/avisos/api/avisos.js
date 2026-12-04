// export const heroNotice = {
//     ref: 'CIR-2025-048',
//     dept: 'TI & Operaciones',
//     deadline: 'Límite: 28 Feb 2025, 18:00 hrs',
//     title: 'Protocolo Mandatorio de Actualización de Seguridad & Claves MFA Corporativas',
//     body: 'En conformidad con la auditoría ISO/IEC 27001 de este trimestre, todo el personal debe revalidar sus accesos biométricos y configurar el doble factor mediante hardware token o aplicación autorizada. Las cuentas que no registren conformidad antes del viernes serán suspendidas preventivamente por el equipo de ciberseguridad.',
//     steps: ['Descargar cliente VPN v4.9.1 certificado', 'Configurar Microsoft Authenticator corporativo'],
//     author: 'Ing. Fernando Valdés',
//     role: 'Oficina de Seguridad de la Información',
//     read: 432,
//     total: 480,
//     pdf: 'Circular PDF (1.4 MB)',
//     cutoff: { title: 'Corte Técnico Automático', when: 'Sábado 1 de Marzo, 00:01 hrs' },
//     support: 'Mesa TI ext. 4040',
// };

export const departments = [
    { key: 'all', label: 'Todos' },
    { key: 'rrhh', label: 'Recursos Humanos' },
    { key: 'operaciones', label: 'Operaciones' },
    { key: 'direccion', label: 'Dirección General' },
    { key: 'ti', label: 'Tecnología & Ciberseguridad' },
];

export const urgencyOptions = [
    { value: 'all', label: 'Todas las Prioridades' },
    { value: 'urgent', label: '🔴 Urgente / Obligatorio' },
    { value: 'info', label: '🔵 Informativo' },
    { value: 'event', label: '🟡 Próximo Evento' },
];

/**
 * detail.type: 'attachment' | 'banner' | 'impact' | 'contact' | 'status' | 'capacity'
 * action.type: 'icons' | 'button' | 'text'
 * priority.type: 'high' | 'info' | 'event'
 */
export const notices = [
    {
        id: 'a1',
        dept: 'rrhh',
        urgency: 'urgent',
        chip: { label: 'Recursos Humanos', cls: 'bg-secondary-fixed text-on-secondary-fixed' },
        priority: { type: 'high', label: 'Prioridad Alta' }, //urgent
        meta: 'Circular RH-2026-12 · 24 Noviembre 2026',
        title: 'Recordatorio cursos IFRS 9 y Administración de Riesgos',
        body: '¡Buen día, chicos! Espero que tengan un excelente día. Les escribo para comentarles sobre los avances de los cursos. han sido muy favorables, de verdad hemos tenido un muy buen avance en general. ¡Muchas gracias por su compromiso! Sin embargo, aún nos faltan algunos colaboradores que no han terminado, o incluso que aún no han comenzado. Les dejo aquí la lista: ¡Animo! Aún tenemos el día de hoy para dejarlo listo. Cualquier duda que tengan con la plataforma o con el curso, me dicen y les ayudo con gusto.',
        detail: { type: 'attachment', file: 'https://www.amazon.com.mx/', size: '840 KB' },
        author: 'Lorely',
        action: { type: 'icons' },
    },
    {
        id: 'a2',
        dept: 'direccion',
        urgency: 'event',
        chip: { label: 'Dirección General', cls: 'bg-primary-fixed text-on-primary-fixed' },
        priority: { type: 'event', label: '15 Mar 2025' },
        meta: 'Convocatoria General · 22 Feb 2025',
        title: 'Recordatorio cursos IFRS 9 y Administración de Riesgos',
        body: 'Buena tarde jóvenes. Me sumo al mensaje de nuestra Jefa de Talento Humano y los invito a que hagamos de este compromiso una prioridad. La capacitación no debe verse únicamente como una obligación, sino como una oportunidad para seguir creciendo personal y profesionalmente. Confío en la responsabilidad y el compromiso de cada uno de ustedes. Demostremos con acciones ese sentido de pertenencia que nos distingue como equipo Pío XII. Estoy seguro de que podemos cumplir en tiempo y forma. ¡Ánimo, jóvenes! Contamos con ustedes.',
        // detail: { type: 'banner', label: 'Transmisión Híbrida' },
        detail: { type: 'attachment', file: 'https://www.amazon.com.mx/', size: '840 KB' },
        author: 'Manuel',
        action: { type: 'button', label: 'Agendar en Outlook', variant: 'soft' },
    },
    {
        id: 'a3',
        dept: 'operaciones',
        urgency: 'info',
        chip: { label: 'Operaciones', cls: 'bg-tertiary-fixed text-on-tertiary-fixed' },
        priority: { type: 'info', label: 'Informativo' },
        meta: 'Aviso OP-88 · 21 Feb 2025',
        title: 'Mantenimiento de Servidores Centrales',
        body: 'Buen día, Debido a procesos de mantenimiento general a los servidores informamos que mañana jueves 26 de noviembre los servicios de: aplicativo móvil, cajero automático y tarjeta de débito estarán temporalmente fuera de servicio a partir de las 3 de la tarde. Solicitamos anticipar sus movimientos hasta antes de esta hora. Este proceso finalizará el viernes 27 de noviembre por la mañana.También les pedimos compartir esta imagen en sus estados de WhatsApp para informar a nuestros socios. ¡Gracias por su apoyo!.',
        detail: {
            type: 'impact',
            rows: [
                { label: 'Impacto en accesos remotos:', value: 'Parcial (~40 min)', cls: 'text-secondary' },
                { label: 'Acceso presencial al campus:', value: 'Restringido', cls: 'text-error' },
            ],
        },
        author: 'Carlos',
        action: { type: 'text', label: 'Vence: 02 Mar' },
    },
    {
        id: 'a4',
        dept: 'ti',
        urgency: 'info',
        chip: { label: 'Ciberseguridad', cls: 'bg-secondary-fixed text-on-secondary-fixed' },
        priority: { type: 'info', label: 'Campaña Continua' },
        meta: 'Alerta TI-2025-05 · 19 Feb 2025',
        title: 'Detección de Campaña Phishing Suplantando al Proveedor de Nómina',
        body: 'Se han interceptado correos apócrifos provenientes de un dominio falso de verificación de nómina. Recuerde que ningún equipo interno solicitará su contraseña bancaria por correo ni mensaje de texto.',
        detail: { type: 'contact', icon: 'shield', text: 'Remitir sospechas a: ciso@empresa.com' },
        author: 'Francisco',
        action: { type: 'text', label: '312 confirmaciones' },
    },
    {
        id: 'a5',
        dept: 'rrhh',
        urgency: 'urgent',
        chip: { label: 'Recursos Humanos', cls: 'bg-secondary-fixed text-on-secondary-fixed' },
        priority: { type: 'high', label: 'Firma Requerida' },
        meta: 'Código de Ética · 16 Feb 2025',
        title: 'Renovación Anual de carta de antecedentes penales.',
        body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum..',
        detail: { type: 'status', label: 'Estatus personal:', value: 'Pendiente' },
        author: 'Lorely',
        action: { type: 'button', label: 'Firmar Formulario', variant: 'primary' },
    },
    {
        id: 'a6',
        dept: 'operaciones',
        urgency: 'event',
        chip: { label: 'Bienestar & Comunidad', cls: 'bg-tertiary-fixed text-on-tertiary-fixed' },
        priority: { type: 'event', label: '05 Mar 2025' },
        meta: 'Convocatoria Voluntariado · 14 Feb 2025',
        title: 'Jornada de Reforestación Urbana y Donación Comunitaria',
        body: 'Como parte de nuestra campaña y actividades de "Caja Pío XII se Viste de Verde", tenemos una cordial invitación por parte del H. Ayuntamiento para sumarnos, junto a otras instituciones, a la conmemoración del Día Mundial del Medio Ambiente. Nuestra participación será e Jueves 04 de junio.Nuestra actividad consistira en labores de limpieza y reforestación de árboles en el bordo del río.Horario y punto de reunión: Por confirmar (se actualizara a la brevedad)..',
        detail: { type: 'capacity', icon: 'park', text: 'Cupo limitado a 120 participantes (85 registrados)' },
        author: 'Alejandra',
        action: { type: 'button', label: 'Registrarme', variant: 'soft' },
    },
];

export const archivedNotices = [
    { id: 'h1', title: 'CIR-2024-112: Cierre Fiscal y Aguinaldos Diciembre 2024', meta: 'Emitido por Finanzas · Expiró el 31 Dic 2024', acks: '480/480 Acuses' },
    { id: 'h2', title: 'CIR-2024-098: Plan Maestro de Retorno Presencial Flexible (Híbrido 3x2)', meta: 'Emitido por Dirección de Operaciones · Expiró el 15 Nov 2024', acks: '476/480 Acuses' },
    { id: 'h3', title: 'CIR-2024-075: Actualización del Plan Médico y Seguro de Gastos Mayores', meta: 'Emitido por Recursos Humanos · Expiró el 30 Sep 2024', acks: '480/480 Acuses' },
];
