import { Icon } from "../../../../components/ui/Icon";

export const ModalSucursal = ({sucursales, handleCloseModal, handleCreateSucursal, newSucursal, setNewSucursal, formError, setFormError}) => {
  console.log(sucursales.length+1);
  
    return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-nueva-sucursal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3
                  id="modal-nueva-sucursal-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Nueva sucursal
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Configura los datos iniciales y metas para el ejercicio 2027.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Cerrar modal"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <form onSubmit={handleCreateSucursal} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Nombre de la sucursal
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Sucursal Ojocaliente"
                      value={newSucursal.nombre}
                      onChange={(e) => {
                        setNewSucursal((prev) => ({ ...prev, nombre: e.target.value }));
                        if (formError) setFormError('');
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                    />
                    {formError && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{formError}</p>
                    )}
                  </div>

                  <div className="sm:col-span-1">
                    <label className="mb-1.5 block text-xs font-medium text-slate-600">
                      Grupo
                    </label>
                    <select
                      value={newSucursal.grupo ?? '2'}
                      onChange={(e) =>
                        setNewSucursal((prev) => ({ ...prev, grupo: e.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                    >
                      <option value="1">Grupo 1</option>
                      <option value="2">Grupo 2</option>
                    </select>
                  </div>
                </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-slate-800">Estado inicial</p>
                  <p className="text-[11px] text-slate-500">
                    Define si la sucursal iniciará activa en el tablón.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={newSucursal.activa}
                  onClick={() =>
                    setNewSucursal((prev) => ({ ...prev, activa: !prev.activa }))
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    newSucursal.activa ? 'bg-[#142130]' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      newSucursal.activa ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500">
                    Meta de cartera de crédito ($ MXN)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="4500000"
                    value={newSucursal.credito}
                    onChange={(e) =>
                      setNewSucursal((prev) => ({ ...prev, credito: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500">
                    Meta de captación ($ MXN)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="3200000"
                    value={newSucursal.captacion}
                    onChange={(e) =>
                      setNewSucursal((prev) => ({ ...prev, captacion: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500">
                    Meta de socios
                  </label>
                  <input
                    type="number"
                    // step="0.01"
                    min="0"
                    placeholder="180"
                    value={newSucursal.socios}
                    onChange={(e) =>
                      setNewSucursal((prev) => ({ ...prev, socios: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500">
                    Cartera vencida
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="180000"
                    value={newSucursal.vencido}
                    onChange={(e) =>
                      setNewSucursal((prev) => ({ ...prev, vencido: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-200"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#142130] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1e3147]"
                >
                  <Icon name="add" className="text-[18px]" />
                  Agregar sucursal
                </button>
              </div>
            </form>
          </div>
        </div>
)}