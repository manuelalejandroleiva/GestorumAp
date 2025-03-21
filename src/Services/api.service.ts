import axios, { AxiosInstance } from "axios";

import TokenService from "./token.service";
import { navigates } from "@/RootNavigation";
import { Platform } from "react-native";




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
        ...(Platform.OS === "ios" && { "iOS-App": "User-Agent" }),
      },
    });
    //This is the original
    this.api2 = axios.create({
      baseURL: url,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(Platform.OS === "ios" && { "iOS-App": "User-Agent" }),
      },
    });
    //This is the temporary


    this.api2.interceptors.request.use(
      async (config) => {
        console.log("Request Headers (iOS):", config.headers);
        return config;
      },
      (error) => Promise.reject(error)
    );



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
