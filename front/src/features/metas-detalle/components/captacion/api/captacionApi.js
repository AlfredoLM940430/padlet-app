import padletApi from "../../../../../lib/padletApi";


export const captacionApi= {
    updateCaptacion: (data) => padletApi.post('/meta-captacion', data).then(res => res.data),
    getCaptacion: () => padletApi.get('/get-captacion').then(res => res.data),  
};