import axios from 'axios';

export function httpInterceptor() {
  axios.interceptors.request.use(request => {
    request.baseURL = process.env.VUE_APP_BASE_URL;
    console.log('Making request to ' + request.baseURL);
    return request;
  });
}
