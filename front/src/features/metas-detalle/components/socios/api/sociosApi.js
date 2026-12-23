import padletApi from "../../../../../lib/padletApi";

export const sociosApi= {
    updateSocios: (data) => padletApi.post('/meta-socios', data).then(res => res.data),
    getSocios: () => padletApi.get('/get-socios').then(res => res.data),  
};