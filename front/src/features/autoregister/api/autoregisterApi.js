import padletApi from "../../../lib/padletApi";

export const autoregisterApi= {
    newColab: (data) => padletApi.post('/new-colab', data).then(res => res.data),
};