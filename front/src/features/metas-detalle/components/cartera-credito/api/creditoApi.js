import padletApi from "../../../../../lib/padletApi";

export const creditoApi= {
    updateCredito: (data) => padletApi.post('/meta-credito', data).then(res => res.data),
    getCredito: () => padletApi.get('/get-credito').then(res => res.data),  
};