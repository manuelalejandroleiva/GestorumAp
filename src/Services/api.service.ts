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
            // Access Token was expired
           if( err.response.status === 304 &&
            !originalConfig._retry 
            ){
              originalConfig._retry = true;
              try {
                //Call service
                const rs = await TokenService.getFullToken();
                const newTokens = rs;
                //@ts-ignore
                if(newTokens!==401){
                    
                    await TokenService.setToken({
                      accessToken: newTokens?.accessToken as string,
                      expiresIn: newTokens?.expiresIn as number,
                      refreshToken: newTokens?.refreshToken as string,
                      
                    })
                    //@ts-ignore
                      originalConfig.headers[
                        "Authorization"
                      ] = `Bearer ${newTokens?.accessToken}`;
                      return this.api(originalConfig);
  
                }else{
                  navigates('Login' as never )
                  TokenService.removeToken();
                }
                
              } catch (_error) {
                
                navigates('Login' as never )
                TokenService.removeToken();
                
               
                
              }
  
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
