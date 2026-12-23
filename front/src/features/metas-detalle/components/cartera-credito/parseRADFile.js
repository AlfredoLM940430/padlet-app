// Las columnas se buscan por nombre en el encabezado, no por letra de Excel
const COL_A = 0; // contiene "..NN-..." (sucursal)
const COLS_SALDO = [
  "Saldo Capital",
  "IntDevNorm",
  "IntDevNormNoCob",
  "IntDevMora",
  "IntNormCAVE",
  "IntMoraCAVE",
];
const COL_ESTATUS = "Estado1"; // VIGENTE / VENCIDO

const SUCURSALES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
const DELIMITADORES = ["\t", "|", ";", ","];

const normalizar = (texto) => texto.replace(/\s/g, "").toLowerCase();

// Separa una línea respetando comillas: "1,234.50" es un solo campo
const separarLinea = (linea, delimitador) => {
  const campos = [];
  let campo = "";
  let entreComillas = false;

  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if (entreComillas) {
      if (c !== '"') campo += c;
      else if (linea[i + 1] === '"') campo += linea[++i];
      else entreComillas = false;
    } else if (c === '"' && campo === "") {
      entreComillas = true;
    } else if (c === delimitador) {
      campos.push(campo);
      campo = "";
    } else {
      campo += c;
    }
  }
  campos.push(campo);
  return campos;
};

// Localiza la fila de encabezados, el delimitador y la posición de cada columna
const buscarEncabezado = (lineas) => {
  const nombres = [...COLS_SALDO, COL_ESTATUS].map(normalizar);
  let faltantes = [...COLS_SALDO, COL_ESTATUS];

  for (let fila = 0; fila < Math.min(lineas.length, 20); fila++) {
    for (const delimitador of DELIMITADORES) {
      const titulos = separarLinea(lineas[fila], delimitador).map(normalizar);
      const indices = nombres.map((n) => titulos.indexOf(n));
      if (indices.every((i) => i >= 0)) {
        const colEstatus = indices.pop();
        return { fila, delimitador, colsSaldo: indices, colEstatus };
      }
      const sinEncontrar = [...COLS_SALDO, COL_ESTATUS].filter(
        (_, i) => indices[i] < 0
      );
      if (sinEncontrar.length < faltantes.length) faltantes = sinEncontrar;
    }
  }
  throw new Error(`No se encontraron las columnas: ${faltantes.join(", ")}`);
};

// Importe en centavos, para evitar errores de redondeo al sumar
const aCentavos = (valor = "") => {
  const texto = valor.replace(/[$,\s]/g, "");
  const negativo = /^\(.*\)$|-$/.test(texto);
  const numero = Number(texto.replace(/[()]|-$/g, "")) || 0;
  return Math.round(numero * 100) * (negativo ? -1 : 1);
};

// Equivale a =MID(A5, FIND("-", A5) - 2, 2)
const obtenerSucursal = (valor = "") => {
  const guion = valor.indexOf("-");
  if (guion < 2) return null;
  const codigo = valor.slice(guion - 2, guion).trim();
  return /^\d+$/.test(codigo) ? Number(codigo) : null;
};

export const parseRADFile = (contenido) => {
  const lineas = contenido.split(/\r\n|\n|\r/);
  const { fila, delimitador, colsSaldo, colEstatus } = buscarEncabezado(lineas);

  const acumulado = new Map(
    SUCURSALES.map((s) => [s, { vigente: 0, vencido: 0, total: 0 }])
  );
  let filasLeidas = 0;

  for (const linea of lineas.slice(fila + 1)) {
    const campos = separarLinea(linea, delimitador);
    const sucursal = acumulado.get(obtenerSucursal(campos[COL_A]));
    if (!sucursal) continue;

    // Equivale a =SUM(O5:T5)
    const importe = colsSaldo.reduce((acc, i) => acc + aCentavos(campos[i]), 0);
    const estatus = (campos[colEstatus] || "").trim().toUpperCase();

    sucursal.total += importe; // SUMIF: todos los estatus
    if (estatus === "VIGENTE") sucursal.vigente += importe;
    if (estatus === "VENCIDO") sucursal.vencido += importe;
    filasLeidas++;
  }

  if (filasLeidas === 0) {
    throw new Error("No se encontraron registros de las sucursales 1 a 4.");
  }

  // Supuesto: la primera fecha dd/mm/aaaa del encabezado es la de corte
//   const encabezado = lineas.slice(0, fila).join(" ");
//   console.log(encabezado);
  
//   const fechaReporte = encabezado.match(/\b\d{2}\/\d{2}\/\d{4}\b/)?.[0] ?? null;
    const encabezado = lineas.slice(0, fila).join(" ");
    console.log(encabezado);

    const match = encabezado.match(
    /(?:^|[^\d])(\d{2})\/(\d{2})\/(\d{2}|\d{4})(?:[^\d]|$)/
    );

    const fechaReporte = match
    ? `${match[1]}/${match[2]}/${match[3].length === 2 ? `20${match[3]}` : match[3]}`
    : null

  return {
    fechaReporte,
    registros: SUCURSALES.map((codigo) => {
      const { vigente, vencido, total } = acumulado.get(codigo);
      return {
        codigo,
        vigente: vigente / 100,
        vencido: vencido / 100,
        total: total / 100,
      };
    }),
  };
};
