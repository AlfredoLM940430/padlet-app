import padletApi from "../../../lib/padletApi";

export const configApi= {
    //createAnualMetas: () => padletApi.post('/annual-goal').then(res => res.data),
    createAnualMetas: (data) => padletApi.post('/annual-goal', data).then(res => res.data),  
    getAnualMetas: () => padletApi.get('/get-annual-goal').then(res => res.data),  
};