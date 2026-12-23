import padletApi from "../../../lib/padletApi";

export const recapApi= {
    getRecap: () => padletApi.get('/get-recap').then(res => res.data),  
};