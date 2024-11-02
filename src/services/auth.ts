import { isNil } from 'lodash';
import router from '@/router';
import axios from 'axios';

interface Callback {
  (message: any): void;
}

export default {

  isAuthenticated() {
    const user = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    return !isNil(user) && !isNil(token);
  },

  // Only for testing
  dummy_successful_login(creds, redirect: string, onSuccess: Callback, onError: Callback) {
    const user = {
      grant_type: "password",
      client_id: "8okRYORQww9VK0x3UTHAe8rl0dDvCUL6s3d6T43z",
      client_secret: "sOyagG4VyhuBuVjrxzPtO848IbLSk19q7xGKp83c7FDNnNRGJRKOX3RAFI0F4SQMNtIx2Gg9xQTxPPKaTMikniMSbci7nppISLKq8EoRB5U8RZslOPu85AB4H5hI5EsZ",
      username: creds.username,
      password: creds.password
    };

    if (redirect) {
      router.push({ path: redirect, hash: '#logged_in' })
    }
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', 'secret_token');
    localStorage.setItem('refresh_token', 'secret_refresh_token');

    onSuccess(user);
  },

  login(creds, redirect: string, onSuccess: Callback, onError: Callback) {

    const user = {
      grant_type: "password",
      client_id: "8XE5YdZbhRdcLLovx3LxxhUQbKl2QPO0rvGMpWHy",
      client_secret: "tybRzdzdcPykS7z358UqEMZApKJc6V36YwLBWvswHohVwFATJWmELCrXOs6zVQkEAChNlP87s1aQDxzkqu8O00PBQ1Qxv8vEf5XvGdxnneryOqxQBPri295Zve0fw42J",
      username: creds.username,
      password: creds.password
    };

    axios
    .post('/oauth2/token/', user)
    .then(response => {
      if (redirect) {
        router.push({ path: redirect, hash: '#logged_in' })
      }
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('refresh_token', response.data.refresh_token);
      localStorage.setItem('token_valid_until_timestamp', String(response.data.expires_in + (Math.floor(Date.now() / 1000))));

      onSuccess(user.username);
    })
    .catch(error => {
      onError(error);
    })
  },

  refresh_access_token(onSuccess: Callback, onError: Callback) {
    const payload = {
      grant_type: "refresh_token",
      client_id: "8XE5YdZbhRdcLLovx3LxxhUQbKl2QPO0rvGMpWHy",
      client_secret: "tybRzdzdcPykS7z358UqEMZApKJc6V36YwLBWvswHohVwFATJWmELCrXOs6zVQkEAChNlP87s1aQDxzkqu8O00PBQ1Qxv8vEf5XvGdxnneryOqxQBPri295Zve0fw42J",
      refresh_token: localStorage.getItem('refresh_token')
    };

    axios
    .post('/oauth2/token/', payload)
    .then(response => {
      
      localStorage.setItem('token', response.data.access_token);
      if (response.data.refresh_token != undefined)
        localStorage.setItem('refresh_token', response.data.refresh_token);
      localStorage.setItem('token_valid_until_timestamp', String(response.data.expires_in + (Math.floor(Date.now() / 1000))));

      onSuccess(response);
    })
    .catch(error => {
      onError(error);
    }) 
  },

  signUp(details, onSuccess: Callback, onError: Callback) {

    const user = {
      email: details.email,
      password: details.password,
      first_name: details.firstName,
      last_name: details.lastName,
    };

    axios
    .post('/users/register', user)
    .then(response => {
      onSuccess(response);
    })
    .catch(error => {
      onError(error);
    })
  },

  // To log out
  logout: function (callback?: Callback) {
    this.clearLocalStorage();
    router.push({ path: '/', hash: '#logged_out' })

    if (callback) {
      callback("You have been logged out");
    }
  },

  clearLocalStorage() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("token_valid_until_timestamp");
    localStorage.removeItem("refresh_token");
  }
}
