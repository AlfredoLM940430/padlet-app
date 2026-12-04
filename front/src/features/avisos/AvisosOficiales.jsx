import { useState } from "react";
// import { archivedNotices, notices } from "./api/avisos";
import AvisosHeader from "./components/AvisosHeader";
import NoticeCard from "./components/NoticeCard";
import ArchiveAccordion from "./components/ArchiveAccordion";
import NewNoticeModal from "./components/NewNoticeModal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { noticesApi } from "./api/noticesApi";
import { useAuth } from "../../app/hooks/useAuth";
import Swal from 'sweetalert2';

export default function AvisosOficiales() {
    const [modalOpen, setModalOpen] = useState(false);

    const { user } = useAuth();

    const {
        data: noticesData,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['notices'],
        queryFn: () => noticesApi.getNotices(),
    });

    const noticesList = Array.isArray(noticesData)
        ? noticesData
        : (noticesData?.notices ?? []);

    const qc = useQueryClient();
    const { mutate: saveNotice } = useMutation({
        mutationFn: noticesApi.newNotice,
        onSuccess: (data) => {
            //console.log('Aviso guardado en MongoDB con éxito:', data);
            qc.invalidateQueries({ queryKey: ["notices"] });
            setModalOpen(false);
            Swal.fire('Creado!', 'El aviso ha sido creado correctamente.', 'success');
        },
        onError: (error) => {
            console.error('Error al guardar el aviso:', error);
        },
    });

    const publish = (form) => {
        saveNotice({
            ...form,
            author: user?.id,
        });
    };

    const sorted = [...noticesList].sort((a, b) => Number(b.pin) - Number(a.pin));

    const { active: activeNotices, archived: archivedNotices } = sorted.reduce(
        (acc, notice) => {
            if (notice.archived) {
                acc.archived.push(notice);
            } else {
                acc.active.push(notice);
            }
            return acc;
        },
        { active: [], archived: [] }
    );
    
    return (
        <div className="flex flex-col w-full">
            <AvisosHeader onNew={() => setModalOpen(true)} />
            <div className="w-full px-margin py-space-lg flex flex-col gap-space-xl">
                <div className="flex flex-col gap-space-md">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
                        {isLoading && (
                            <p className="col-span-full text-center text-on-surface-variant font-body-md py-space-xl">
                                Cargando avisos...
                            </p>
                        )}

                        {isError && (
                            <p className="col-span-full text-center text-error font-body-md py-space-xl">
                                No se pudieron cargar los avisos.
                            </p>
                        )}

                        {!isLoading && !isError && activeNotices.map((n) => (
                            <NoticeCard key={n._id ?? n.id} notice={n} user={user} />
                        ))}

                        {!isLoading && !isError && activeNotices.length === 0 && (
                            <p className="col-span-full text-center text-on-surface-variant font-body-md py-space-xl">
                                Ningún aviso pendiente.
                            </p>
                        )}
                    </div>
                </div>

                {archivedNotices.length === 0 ? ('') : <ArchiveAccordion items={archivedNotices} />}
                
            </div>

            <NewNoticeModal user={user} open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={publish} />
        </div>
)}
