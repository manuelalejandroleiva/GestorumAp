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



    this.api2.interceptors.response.use(
      (res) => {
        return res;
      },
      async (err) => {
        const originalConfig = err.config;
    
        if (err.response) {
          const state = await NetInfo.fetch();
    
          if (state.isConnected) {
            if (err.response.status === 401 && !originalConfig._retry) {
              originalConfig._retry = true;
    
              const token = await TokenService.getFullToken(); // Assuming this method refreshes the token
    
              if (token) {
                await TokenService.setToken(token as TOkenData);
                axios.defaults.headers.common['Authorization'] = `Bearer ${token.token}`;
    
                // Retry the original request with new token
                return this.api2(originalConfig);
              } else {
                navigates('Login');
              }
            }
    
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
