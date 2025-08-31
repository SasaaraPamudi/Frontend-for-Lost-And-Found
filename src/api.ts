import axios from 'axios';


const API = axios.create({
    baseURL: 'http://localhost:8075',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getUserItems = (userId: string) =>
    API.get(`/items/user/${userId}`);

export const getUserRequests = (userId: string) =>
    API.get(`/requests/user/${userId}`);

export default API;
