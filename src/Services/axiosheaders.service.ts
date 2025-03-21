import { Platform } from "react-native";
import TokenService from "./token.service";
import { decode } from "base-64";






// Default headers
export const defaultHeaders = {
  Accept: "application/json",
  "Content-Type": "application/json",
  "os": Platform.OS === 'ios' ? 'ios': 'android'
};

// Headers with Data
export const headersWithData = {
  
  "Content-Type": "multipart/form-data"
};


const headerNormal = async () => {
  const token = await (TokenService.getFullToken());
  return {
    ...defaultHeaders,
    Authorization: `Bearer ${token?.token}`,
  }

}



// Headers with Bearer Auth
const headersWithCredentials = async () => {
  //Get token to Log In
  const token = await (TokenService.getFullToken());
 
  
  return  {
    ...defaultHeaders,
    Authorization: `Bearer ${token?.token}`,
    ...(Platform.OS === 'ios' 
    ? { "X-API-TOKEN": decode(token?.connect as string) } 
    : { "X-API-TOKEN": token?.connect  })
  };
 
}








export const headersWithCredentialsFile = async () => {
  return {
    ...headersWithData, // Use headers with data for file upload
    
  };
};


// Export all header-related functions
const AxiosHeaders = {
  headersWithCredentials,
  headersWithCredentialsFile,

  headerNormal,

  headersWithData, // Export headers with data
};

export default AxiosHeaders;