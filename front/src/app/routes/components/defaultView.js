export const permissions = {
    0: ['avisos', 'metas', 'notas', 'agregarAdmin', 'metas-detalle'],       // gerencias
    1: ['avisos', 'metas', 'notas', 'agregarAdmin', 'metas-detalle'],       // rrhh
    10: ['avisos', 'metas', 'notas', 'agregarAdmin', 'metas-detalle'],      // jefaturas
    11: ['avisos', 'metas', 'notas', 'agregarAdmin', 'metas-detalle'],      // colaboradores
    100: ['avisos', 'metas', 'notas', 'agregarAdmin', 'metas-detalle', 'configuracion'],     // admin
};

export const isAutorized = (level, view) => {
    const permitidas = permissions[level] || [];
    return permitidas.includes(view);
};

export const defaultView = (level) => {
    const permitidas = permissions[level] || [];
    return permitidas[0] || null;
};