import { axiosInstance } from '../helper/axios-config';


const getGeneros = () => {
    return axiosInstance.get('generos', {
        header: {
            'Content-Type': 'application/json'
        }
    });
}

const createGeneros = (data) => {
    return axiosInstance.post('generos', data, {
        header: {
            'Content-Type': 'application/json'
        }
    });
}

const updateGeneros = (generoId, data) => {
    return axiosInstance.put(`generos/${generoId}`, data, {
        header: {
            'Content-Type': 'application/json'
        }
    });
}

export {
    createGeneros, getGeneros, updateGeneros
}