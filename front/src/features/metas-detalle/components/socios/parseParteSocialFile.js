const VALOR_PARTE = 500;
const SERVICIO = "CASO";
const DELIMITADORES = ["\t", "|", ";", ",", " "];

const normalizar = (t = "") => t.replace(/\s/g, "").toLowerCase();

// Separa una línea respetando comillas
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
    } else if (c === '"' && campo === "") entreComillas = true;
    else if (c === delimitador) {
      campos.push(campo);
      campo = "";
    } else campo += c;
  }
  campos.push(campo);
  return campos;
};

const buscarEncabezado = (lineas) => {
  for (let fila = 0; fila < Math.min(lineas.length, 20); fila++) {
    for (const delimitador of DELIMITADORES) {
      const titulos = separarLinea(lineas[fila], delimitador).map(normalizar);
      const colSocio = titulos.indexOf("numerosocio");
      const colServicio = titulos.indexOf("servicio");
      const colSaldo = titulos.indexOf("saldo");
      if (colSocio >= 0 && colServicio >= 0 && colSaldo >= 0) {
        return { fila, delimitador, colSocio, colServicio, colSaldo };
      }
    }
  }
  throw new Error("No se encontraron las columnas NumeroSocio, Servicio y Saldo.");
};

export const parseParteSocialFile = (contenido) => {
  const lineas = contenido.split(/\r\n|\n|\r/);
  const { fila, delimitador, colSocio, colServicio, colSaldo } =
    buscarEncabezado(lineas);
  const centavos = new Map();

  for (const linea of lineas.slice(fila + 1)) {
    const campos = separarLinea(linea, delimitador);
    if ((campos[colServicio] || "").trim().toUpperCase() !== SERVICIO) continue;

    // Equivale a =MID(A4, FIND("-", A4) - 2, 2)
    const socio = campos[colSocio] || "";
    const guion = socio.indexOf("-");
    if (guion < 2) continue;
    const codigo = Number(socio.slice(guion - 2, guion));
    if (!codigo) continue;

    const saldo = Number((campos[colSaldo] || "").replace(/[$,\s]/g, "")) || 0;
    centavos.set(codigo, (centavos.get(codigo) || 0) + Math.round(saldo * 100));
  }

  if (centavos.size === 0) {
    throw new Error(`No se encontraron registros con servicio ${SERVICIO}.`);
  }

  return {
    registros: [...centavos]
      .sort(([a], [b]) => a - b)
      .map(([codigo, c]) => ({
        codigo,
        saldo: c / 100,
        partes: c / 100 / VALOR_PARTE,
      })),
  };
};