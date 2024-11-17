import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";

import Toast from 'react-native-toast-message';
import NetInfo from '@react-native-community/netinfo';
import { Alert } from "react-native";
import { TOkenData } from "../interfaces/AuthInterfaces";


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





    //THis is the original
    let retryCount = 0;
    const maxRetries = 3;



    this.api2.interceptors.response.use(
      (res) => {
        return res;
      },
      async (err) => {
        const originalConfig = err.config;

        if (err.response) {
          const state = await NetInfo.fetch();

          if (state.isConnected) {
            const token = await TokenService.getFullToken()
            if (err.response.status === 401

            ) {
              originalConfig._retry = true;

              await TokenService.setToken(token as TOkenData)

              navigates('Login');

              return Promise.reject(err);  // Exit the interceptor for this error case
            } else {

              await TokenService.setToken(token as TOkenData)

            }
          } else {
            Alert.alert('Ocurrió un problema con la solicitud. Inténtelo de nuevo más tarde.');
          }
        }

        return Promise.reject(err);
      }
    );



  }

  //Check if the email can be used for register

}

const singleton = new ApiService();
export default singleton;
