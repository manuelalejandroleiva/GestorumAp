import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";

import Toast from 'react-native-toast-message';
import NetInfo from '@react-native-community/netinfo';
import { Alert } from "react-native";
import { TOkenData } from "../interfaces/AuthInterfaces";


const baseURL = process.env.API_URL_LOGIN ?? 'https://api.gestorumael.com';
const url = process.env.API_URL_ORIGINAL  ?? 'https://api.gestorumael.com/api/v2'

class ApiService {
  api: AxiosInstance;
  api2: AxiosInstance;
  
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
          
          if (err.response.status == 401 && !originalConfig._retry) {
            originalConfig._retry = true;
            
            navigates('Login');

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
