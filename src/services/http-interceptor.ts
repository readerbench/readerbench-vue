import axios from 'axios';

export function httpInterceptor() {
  axios.interceptors.request.use(request => {
    request.baseURL = process.env.VUE_APP_BASE_URL;
    request.headers = request.headers ?? {};

    request.headers.Authorization = 'Bearer ' + localStorage.getItem('token');
    return request;
  });
}
