import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";
import { request } from "react-native-permissions";

const baseURL = process.env.API_URL_LOGIN;
const url = process.env.API_URL_ORIGINAL

class ApiService {
  api: AxiosInstance;
  api2: AxiosInstance;
  called: boolean = false;

  constructor() {

    //This is temporary for the login functionality
    console.log(baseURL)

    this.api = axios.create({
      baseURL: baseURL,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    //This is the original
    this.api2 = axios.create({
      baseURL: url,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    //This is the temporary


    this.api.interceptors.response.use(
      (res) => {        
        return res;
      },
      async (err) => {
        const originalConfig = err.config;

        if (err.response) {
          // Verificar si el error es un 401 (Unauthorized)
          if (err.response.status === 401) {
            // Redirigir al usuario a la página de login
            navigates('Login');

            // Limpiar el token almacenado
            TokenService.removeToken();

            return Promise.reject(err);  // Salir del interceptor
          }
        }

        // Intentar obtener el token completo si no es un error 401
        const tokens = await TokenService.getFullToken();

        // Si no existe token, redirigir a la página de login
        if (!tokens || !tokens.token) {
          navigates('Login');
          TokenService.removeToken();
          return Promise.reject('No token found');
        }

        // Si existe token, intentar hacer la solicitud nuevamente con el token actualizado
        originalConfig.headers["Authorization"] = `Bearer ${tokens.token}`;
        originalConfig.headers["X-API-TOKEN"] = `${tokens.token}`;

        try {
          // Intentar nuevamente la solicitud con el token actualizado
          return this.api(originalConfig);
        } catch (retryError) {
          // En caso de que el reintento falle, rechazar la promesa
          return Promise.reject(retryError);
        }
      }
    );

  
    //THis is the original
    this.api2.interceptors.response.use(
      (res) => {        
        return res;
      },
      async (err) => {
        const originalConfig = err.config;

        if (err.response) {
          // Verificar si el error es un 401 (Unauthorized)
          if (err.response.status === 401) {
            // Redirigir al usuario a la página de login
            navigates('Login');

            // Limpiar el token almacenado
            TokenService.removeToken();

            return Promise.reject(err);  // Salir del interceptor
          }
        }

        // Intentar obtener el token completo si no es un error 401
        const tokens = await TokenService.getFullToken();

        // Si no existe token, redirigir a la página de login
        if (!tokens || !tokens.token) {
          navigates('Login');
          TokenService.removeToken();
          return Promise.reject('No token found');
        }

        // Si existe token, intentar hacer la solicitud nuevamente con el token actualizado
        originalConfig.headers["Authorization"] = `Bearer ${tokens.token}`;
        originalConfig.headers["X-API-TOKEN"] = `${tokens.token}`;

        try {
          // Intentar nuevamente la solicitud con el token actualizado
          return this.api2(originalConfig);
        } catch (retryError) {
          // En caso de que el reintento falle, rechazar la promesa
          return Promise.reject(retryError);
        }
      }
    );


  }

  //Check if the email can be used for register

}

const singleton = new ApiService();
export default singleton;
