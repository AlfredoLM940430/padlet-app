import padletApi from "../../../../lib/padletApi";

export const usersApi = {
    getUsers: ({ user, signal }) => padletApi.get(`/users/${encodeURIComponent(user)}`, { signal }).then((res) => res.data),
    updateInfoUsers: (id, data) => padletApi.post(`/update/${id}`, data).then(res => res.data),  
    changePassword: ( data ) => padletApi.post(`/update-profile`, data).then((res) => res.data),
};