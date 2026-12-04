import { useState } from "react";
import Avatar from "../../../components/ui/Avatar";
import { Icon } from "../../../components/ui/Icon";
import { Action } from "./Action";
import NoticeDetail from "./NoticeDetail";
import { Priority } from "./Priority";
import EditNoticeModal from "./EditNoticeModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { noticesApi } from "../api/noticesApi";
import Swal from 'sweetalert2';

const deptChip = {
    rrhh: ['Recursos Humanos', 'bg-secondary-fixed text-on-secondary-fixed'],
    direccion: ['Dirección General', 'bg-primary-fixed text-on-primary-fixed'],
    ti: ['Tecnologías de la Información', 'bg-tertiary-fixed text-on-tertiary-fixed'],
};

export default function NoticeCard({ notice, user }) {
    const defaultChip = [notice.dept, 'bg-secondary-fixed text-on-secondary-fixed'];
    const [deptLabel, deptClasses] = deptChip[notice.dept] ?? defaultChip;
    const fecha = new Date(notice?.date).toLocaleDateString(); 

    const [modalOpen, setModalOpen] = useState(false);

    const canManage = notice?.author?._id === user.id;

    const qc = useQueryClient();
    const { mutate: updateNotice, isPending: isUpdating } = useMutation({
        mutationFn: ({ id, data }) => noticesApi.updateNotice(id, data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notices"] });
            setModalOpen(false);
            Swal.fire('Actualizado!', 'El aviso ha sido actualizado correctamente.', 'success');
        },
        onError: (error) => {
            console.error('Error al actualizar el aviso:', error);
        },
    });

    const { mutate: deleteNotice } = useMutation({
        mutationFn: (id ) => noticesApi.deleteNotice(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notices"] });
            Swal.fire('Eliminado!', 'El aviso ha sido eliminado correctamente.', 'success');
        },
        onError: (error) => {
            console.error('Error al eliminar el aviso:', error);
        },
    });

    const { mutate: onConfirming } = useMutation({
        mutationFn: ({ id, userId }) => noticesApi.confirmNotice(id, userId),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["notices"] });
            Swal.fire('Completado!', 'Acuse recibido.', 'success');
        },
        onError: (error) => {
            console.error('Error al eliminar el aviso:', error);
        },
    });

    const onEdit = (form, id) => {
        const payload = {
            ...form,
            author: notice?.author?._id,
        };
        updateNotice({ id, data: payload });
    };

    const onDelete = async(notice) => {
        const result = await Swal.fire({
                title: '¿Deseas eliminar este comunicado?',
                text: "No se podrá revertir esta acción",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Continuar',
            });

            if (result.isConfirmed) {
                deleteNotice(notice)
            }
    }

    const onConfirm = (notice) => {
        if (!notice || !user?.id) return;
        
        onConfirming({ id: notice, userId: user.id });
    }

    return (
        <article 
            className={`bg-surface-container-lowest rounded-xl p-space-md flex flex-col justify-between gap-space-md shadow-sm hover:shadow-md transition-all duration-200
                  ${notice.pin ? 'ring-1 ring-primary/30' : ''}  
            `}
        >
            <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            {notice.pin && (
                                <Icon
                                    name="push_pin"
                                    aria-label="Fijado"
                                    className="text-primary text-[18px]"
                                />
                            )}
                            <span className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm ${deptClasses}`}>
                                {deptLabel}
                            </span>
                        </div>
                        <Priority priority={notice?.urgency} date={notice.expires} />
                    </div>
                <div className="flex flex-col gap-1">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {notice.meta}
                        <span aria-hidden="true" className="opacity-50"> • </span>
                        {fecha}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary">{notice.title}</h3>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">{notice.body}</p>
                <NoticeDetail action={notice?.action} url={notice?.linkUrl} />
                </div>
                    <div className="flex flex-col gap-3 pt-space-sm border-t border-surface-container-high sm:flex-row sm:items-center sm:justify-between">
                        {/* Autor + acciones de gestión */}
                        <div className="group flex items-center justify-between gap-2 min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                                <Avatar name={`${notice?.author?.firstName} ${notice?.author?.lastName}`} />
                                <span className="font-body-sm text-body-sm text-on-surface font-medium truncate">
                                    {`${notice?.author?.firstName} ${notice?.author?.lastName}`}
                                </span>
                            </div>

                            {canManage && (
                                <div className="flex items-center gap-1 shrink-0 sm:hidden sm:group-hover:flex sm:group-focus-within:flex">
                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(true)}
                                        aria-label="Editar"
                                        className="p-1 rounded-md hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                                    >
                                        <Icon name="edit" className="text-[18px]" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onDelete(notice?._id)}
                                        aria-label="Eliminar"
                                        className="p-1 rounded-md hover:bg-surface-container text-on-surface-variant hover:text-error transition-colors"
                                    >
                                        <Icon name="delete" className="text-[18px]" />
                                    </button>
                                </div>
                            )}
                        </div>

                        <Action
                            action={notice?.action}
                            noticeId={notice?._id}
                            currentUserId={user.id}
                            onConfirm={onConfirm}
                            author={notice.author._id}
                            // isConfirming={isConfirming}
                        />
                    </div>
            <EditNoticeModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={onEdit} notice={notice}/>
        </article>
)}
