import { axiosInstance } from '../helper/axios-config';


const getDirectores = () => {
    return axiosInstance.get('directores', {
        header: {
            'Content-Type': 'application/json'
        }
    });
}

const createDirectores = (data) => {
    return axiosInstance.post('director', data, {
        header: {
            'Content-Type': 'application/json'
        }
    });
}

const updateDirectores = (directorId, data) => {
    return axiosInstance.put(`director/${directorId}`, data, {
        header: {
            'Content-Type': 'application/json'
        }
    });
}

export {
    createDirectores, getDirectores, updateDirectores
}