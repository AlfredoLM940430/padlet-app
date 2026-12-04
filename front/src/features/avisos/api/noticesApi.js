import padletApi from "../../../lib/padletApi";

export const noticesApi= {
    getNotices: () => padletApi.get('/get-notices').then(res => res.data),
    newNotice: (data) => padletApi.post('/new-notice', data).then(res => res.data),  
    updateNotice: (id, data) => padletApi.post(`/update-notice/${id}`, data).then(res => res.data),  
    deleteNotice: (id, data) => padletApi.post(`/delete-notice/${id}`, data).then(res => res.data),  
    confirmNotice: (id, userId) => padletApi.post(`/confirm-notice/${id}`, { userId }).then((res) => res.data), 
};