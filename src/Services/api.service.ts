import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";

const baseURL = "https://sandbox.gestorumael.com";

class ApiService {
  api: AxiosInstance;
  called: boolean = false;

  constructor() {

    this.api = axios.create({
      baseURL: baseURL,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });


    this.api.interceptors.response.use(
      (res) => {
        return res;
      },
      async (err) => {
        const originalConfig = err.config;

        if (err.response) {
          // Si la respuesta es un 401 (Unauthorized)
          if (err.response.status === 401) {
            
            // Redirigir al usuario a la página de login
            navigates('Login' as never);

            // Limpiar el token almacenado
            TokenService.removeToken();
          } else {

            const rs = await TokenService.getFullToken();
            const newTokens = rs;
            originalConfig.headers[
              "Authorization"
            ] = `Bearer ${newTokens?.token}`;
            originalConfig.headers[
              "X-API-TOKEN"
            ] = `${newTokens?.token}`;
            return this.api(originalConfig);

          }
        }

        //Check if refreshToken exists and hasn't expired


        return Promise.reject(err);
      }
    );



  }

  //Check if the email can be used for register

}

const singleton = new ApiService();
export default singleton;
