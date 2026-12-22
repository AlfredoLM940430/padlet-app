export function parseFocoopFile(contenido) {
  const lineas = contenido.split(/\r?\n/).filter((l) => l.trim() !== "");

  if (!lineas[0]?.includes("CAPTACION-FOCOOP")) {
    throw new Error("El archivo no corresponde al formato CAPTACION-FOCOOP.");
  }

  // Extraer fecha de la línea 2 ("FECHA: " 14/12/26)
  const fechaMatch = lineas[1]?.match(/\d{2}\/\d{2}\/\d{2,4}/);
  const fechaReporte = fechaMatch ? fechaMatch[0] : "";

  // Helper para separar columnas (soporta tabuladores o campos entre comillas)
  const parsearLinea = (linea) => {
    if (linea.includes("\t")) {
      return linea.split("\t").map((c) => c.replace(/^"|"$/g, "").trim());
    }
    return (
      linea
        .match(/"([^"]*)"|(\S+)/g)
        ?.map((c) => c.replace(/^"|"$/g, "").trim()) || []
    );
  };

  // Línea 3 (índice 2) contiene los encabezados
  const encabezados = parsearLinea(lineas[2] || "");

  // Detectar dinámicamente la columna a sumar (cambia 'SaldoTotal' por 'IntGeneradoMes' si ocupas esa)
  const COLUMNA_OBJETIVO = "SaldoTotal";
  let idxMonto = encabezados.findIndex(
    (h) => h.toLowerCase() === COLUMNA_OBJETIVO.toLowerCase()
  );

  // Fallback por si el encabezado viene ligeramente distinto (índice 14 = SaldoTotal en archivo crudo)
  if (idxMonto === -1) {
    idxMonto = 14;
  }

  // Líneas de datos (de la fila 4 en adelante)
  const filasDatos = lineas.slice(3);
  const acumulado = {};

  filasDatos.forEach((linea) => {
    const cols = parsearLinea(linea);

    // Equivalente exacto a =MID(A4, FIND("-", A4) - 2, 2) sobre NumeroSocio (cols[0])
    const numeroSocio = cols[0] || "";
    const guionIndex = numeroSocio.indexOf("-");
    const claveSucursal =
      guionIndex >= 2
        ? numeroSocio.slice(guionIndex - 2, guionIndex).padStart(2, "0")
        : null;

    // Limpiar símbolos de moneda o comas antes de convertir a número
    const montoRaw = cols[idxMonto] || "0";
    const monto = parseFloat(montoRaw.replace(/[$,\s]/g, "")) || 0;

    if (claveSucursal) {
      acumulado[claveSucursal] = (acumulado[claveSucursal] || 0) + monto;
    }
  });

  const registros = Object.entries(acumulado)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([codigo, total]) => ({
      codigo, // "01", "02", "03"...
      total: Number(total.toFixed(2)),
    }));

  return { fechaReporte, registros };
}