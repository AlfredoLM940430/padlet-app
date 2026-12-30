import padletApi from "../../../../lib/padletApi";

export const usersApi = {
    getUsers: ({ user, signal }) =>
        padletApi
            .get(`/users/${encodeURIComponent(user)}`, { signal })
            .then((res) => res.data),
};