import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";

import Toast from 'react-native-toast-message';
import NetInfo from '@react-native-community/netinfo';
import { Alert } from "react-native";

const baseURL = process.env.API_URL_LOGIN;
const url = process.env.API_URL_ORIGINAL

class ApiService {
  api: AxiosInstance;
  api2: AxiosInstance;
  called: boolean = false;




  constructor() {

    //This is temporary for the login functionality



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
          if (err.response.status === 401 || err.response.status === 502) {
            // Redirigir al usuario a la página de login
            navigates('Login');

            // Limpiar el token almacenado
            await TokenService.removeToken();
            Toast.show({
              type: 'error',
              position: 'bottom',
              text1: `${err.message}`,

            });

            return Promise.reject(err);  // Salir del interceptor
          }
        }

        // Intentar obtener el token completo si no es un error 401

      }
    );


    //THis is the original
    this.api2.interceptors.response.use(
      (res) => {
        return res;
      },
      async (err) => {
        const originalConfig = err.config;
    
        // Verificar si la respuesta está disponible
        if (err.response) {
          const state = await NetInfo.fetch();
          if (state.isConnected) {
            if (err.response.status === 401 || err.response.status === 502) {
              // Redirigir al usuario a la página de login
              navigates('Login');
    
              // Limpiar el token almacenado
              await TokenService.removeToken();
              Toast.show({
                type: 'error',
                position: 'bottom',
                text1: `${err.message}`,
              });
    
              return Promise.reject(err);  // Salir del interceptor
            }
          } else if (!state) {
            Alert.alert('No existe conexión a internet');
          }
        } else {
          // Si no hay respuesta, es un problema de red o conexión
          Alert.alert('Ocurrió un problema con la solicitud. Inténtelo de nuevo más tarde.');
        }
    
        return Promise.reject(err);  // Salir del interceptor para cualquier otro error
      })

  }

  //Check if the email can be used for register

}

const singleton = new ApiService();
export default singleton;
