import axios from "axios";
import {  setAuthenticated } from "../store/auth/authSlice";
import { store } from "../store/store";

// axios.defaults.withCredentials = true;
// axios.defaults.withXSRFToken = true;

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    withXSRFToken: true,
});

instance.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {

        if (error.config.url !== '/api/login') {
            if (error.response?.status === 401) {
                store.dispatch(setAuthenticated(false))
            }
            if (error.response?.status === 419) {
                store.dispatch(setAuthenticated(false))
            }
            if (error.response?.status === 403) {
                window.location.href = '403'; 
            }
        }

        return Promise.reject(error);
    }
);


export default instance


