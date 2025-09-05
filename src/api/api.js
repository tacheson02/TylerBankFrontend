import axios from 'axios';

const axiosParam = {
    baseURL: process.env.REACT_APP_TYLER_BANK_SERVER_API_URL || 'http://localhost:8080/api/v1',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
}

const axiosInstance = axios.create(axiosParam)

const api = (axiosInstance) => {
    return {
        get: (url, headers = {}) => axiosInstance.get(url, {headers}),
        post: (url, data, headers = {}) => axiosInstance.post(url, data, {headers}),
        put: (url, data, headers = {}) => axiosInstance.put(url, headers),
        delete: (url, headers = {}) => axiosInstance.delete(url, headers),
        patch: (url, data, headers = {}) => axiosInstance.patch(url, headers)
    }
}

export default api(axiosInstance);