import { useRef, useState } from "react";
import { Icon } from "../../../../components/ui/Icon";
import { parseRADFile } from "./parseRADFile";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { creditoApi } from "./api/creditoApi";

export const SubirRAD = ({onReporteGuardado}) => {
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
        const resultado = parseRADFile(event.target.result);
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

  const qc = useQueryClient();
  const { mutate: saveCredito } = useMutation({
      mutationFn: creditoApi.updateCredito,
      onSuccess: (data) => {
          console.log(data);
          qc.invalidateQueries({ queryKey: ["credito"] });
          //Swal.fire('Creado!', 'El aviso ha sido creado correctamente.', 'success');
      },
      onError: (error) => {
          console.error('Error al guardar el aviso:', error);
      },
  });


  const handleConfirmarGuardar = async () => {
    if (!previewData) return;
    setSaving(true);
    setError(null);

    try {
      // Conectar endpoint:
      saveCredito(previewData)
      //console.log(previewData);
      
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

    // console.log(previewData);
    // console.log(totalGeneral);
    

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
        <span>Subir RAD</span>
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
                  Resumen CREDITOS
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
                <div key={r.codigo} className="py-2.5">
                    <div className="flex justify-between font-medium text-slate-700">
                    <span>Sucursal {r.codigo}</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        ${r.total.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                    </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 tabular-nums">
                    <span>Vigente: ${r.vigente.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</span>
                    <span>Vencido: ${r.vencido.toLocaleString("es-MX", { minimumFractionDigits: 2 })}</span>
                    </div>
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