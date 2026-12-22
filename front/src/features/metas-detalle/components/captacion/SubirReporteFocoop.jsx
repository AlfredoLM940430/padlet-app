import { useRef, useState } from "react";
import { parseFocoopFile } from "./parseFocoop";
import { Icon } from "../../../../components/ui/Icon";
// Asegúrate de importar tu componente Icon si está en otro archivo, ej:
// import Icon from "./Icon";

export default function SubirReporteFocoop({ onReporteGuardado }) {
  const fileInputRef = useRef(null);
  const [previewData, setPreviewData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const resultado = parseFocoopFile(event.target.result);
        setPreviewData(resultado);
      } catch (err) {
        setError(err.message || "No se pudo leer el archivo.");
      } finally {
        e.target.value = "";
      }
    };

    // ISO-8859-1 conserva acentos y eñes de reportes exportados en Windows/FOCOOP
    reader.readAsText(file, "ISO-8859-1");
  };

  const handleConfirmarGuardar = async () => {
    if (!previewData) return;
    setSaving(true);
    setError(null);

    try {
      // Conecta aquí tu endpoint real para persistir en tu BD:
      /*
      const response = await fetch("/api/metas/captacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(previewData),
      });
      if (!response.ok) throw new Error("Error al guardar en el servidor");
      */

      // Actualiza el estado en MetasDetalle al instante
      onReporteGuardado(previewData);
      setPreviewData(null);
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar los datos.");
    } finally {
      setSaving(false);
    }
  };

  const totalGeneral =
    previewData?.registros.reduce((acc, r) => acc + r.total, 0) || 0;

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.csv,.prn"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center gap-1.5 bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-3.5 py-2 rounded-lg transition-colors shadow-sm"
      >
        <Icon name="upload_file" className="text-[18px]" />
        <span>Subir Captacion_FOCOOP</span>
      </button>

      {/* Notificación rápida si el archivo es inválido */}
      {error && (
        <div className="fixed bottom-4 right-4 z-50 bg-rose-600 text-white text-xs font-medium px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <Icon name="error" className="text-[18px]" />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="ml-2 underline"
          >
            Cerrar
          </button>
        </div>
      )}

      {/* Modal de vista previa y confirmación */}
      {previewData && (
        <div className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  Resumen CAPTACION-FOCOOP
                </h3>
                <p className="text-xs text-slate-500">
                  Fecha de corte: <strong className="text-slate-700">{previewData.fechaReporte || "No detectada"}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewData(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-neutral-100"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="p-4 max-h-80 overflow-y-auto divide-y divide-slate-100 text-sm">
              {previewData.registros.map((r) => (
                <div key={r.codigo} className="py-2.5 flex justify-between items-center">
                  <span className="font-medium text-slate-700">
                    Sucursal {r.codigo}
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    ${r.total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-sm">
              <span className="font-bold text-slate-700">Total Consolidado</span>
              <span className="font-mono font-bold text-primary tabular-nums">
                ${totalGeneral.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="p-4 bg-white border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPreviewData(null)}
                className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleConfirmarGuardar}
                className="px-4 py-2 text-xs font-semibold bg-primary hover:bg-primary-container text-on-primary rounded-lg transition-colors disabled:opacity-50"
              >
                {saving ? "Guardando..." : "Confirmar y Guardar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}