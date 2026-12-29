import { useRef, useState } from "react";
import { parseParteSocialFile } from "./parseParteSocialFile";
import { Icon } from "../../../../components/ui/Icon";
import { sociosApi } from "./api/sociosApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
// Importa Icon igual que en tus otros componentes

const numero = (n) => n.toLocaleString("es-MX", { maximumFractionDigits: 2 });

export const SubirParteSocial = ({ onReporteGuardado }) => {
  const fileInputRef = useRef(null);
  const [previewData, setPreviewData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    setError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        setPreviewData(parseParteSocialFile(event.target.result));
        // setPreviewData((d) => ({
        //   ...(d ?? {}),
        //   fechaReporte: "30/11/2026",
        // }));
      } catch (err) {
        setError(err.message || "No se pudo leer el archivo.");
      } finally {
        input.value = "";
      }
    };
    reader.readAsText(file, "ISO-8859-1");
  };

  const qc = useQueryClient();
  const { mutate: saveSocios } = useMutation({
      mutationFn: sociosApi.updateSocios,
      onSuccess: (data) => {
          console.log(data);
          qc.invalidateQueries({ queryKey: ["socios"] });
      },
      onError: (error) => {
          console.error('Error al guardar el aviso:', error);
      },
  });

  console.log(previewData);

  const handleConfirmarGuardar = async () => {
    if (!previewData) return;
    setSaving(true);
    setError(null);
    try {
      // Conectar endpoint:
      saveSocios(previewData)
      //await onReporteGuardado(previewData);
      setPreviewData(null);
    } catch (err) {
      setError(err.message || "Ocurrió un error al guardar los datos.");
    } finally {
      setSaving(false);
    }
  };

  const totalPartes =
    previewData?.registros.reduce((acc, r) => acc + r.partes, 0) || 0;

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
        <span>Subir Parte Social</span>
      </button>

      {error && (
        <div className="fixed bottom-4 right-4 z-[60] bg-rose-600 text-white text-xs font-medium px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <Icon name="error" className="text-[18px]" />
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} className="ml-2 underline">
            Cerrar
          </button>
        </div>
      )}

      {previewData && (
        <div className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-base">Resumen Parte Social</h3>
              <button
                type="button"
                aria-label="Cerrar"
                onClick={() => setPreviewData(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-neutral-100"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="p-4 max-h-80 overflow-y-auto divide-y divide-slate-100 text-sm">
              {previewData.registros.map((r) => (
                <div key={r.codigo} className="py-2.5 flex justify-between items-center">
                  <span className="font-medium text-slate-700">Sucursal {r.codigo}</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {numero(r.partes)}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-sm">
              <span className="font-bold text-slate-700">Total de partes sociales</span>
              <span className="font-mono font-bold text-primary tabular-nums">
                {numero(totalPartes)}
              </span>
            </div>

            <div className="p-4 border-t border-slate-200 flex justify-end gap-2">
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
};