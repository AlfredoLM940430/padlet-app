import axios from 'axios';
import { goToLogin } from '../helpers/navigate';
//*import getEnvVariables from '../helpers/getEnvVariables';

//*const { VITE_API_URL } = getEnvVariables();

const padletApi = axios.create({
    //* baseURL: VITE_API_URL,
    baseURL: import.meta.env.VITE_API_URL
});

padletApi.interceptors.request.use(config => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
    }

    return config;
}, error => {
    return Promise.reject(error);
});

padletApi.interceptors.response.use(
    response => response,
    error => {
        console.log(error.response);
        if (error.response && (error.response.status === 401)) {
            localStorage.removeItem('token');
            goToLogin()
        }

        return Promise.reject(error);
    }
);

export default padletApi;