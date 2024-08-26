import  TokenService  from "./token.service";






// Default headers
export const defaultHeaders = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

// Headers with Data
export const headersWithData = {
  Accept: "application/json",
  "Content-Type": "multipart/form-data",
};


const headerNormal=async()=>{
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
    return {
      ...defaultHeaders,
      Authorization: `Bearer ${token?.token}`,
      "X-API-TOKEN":`${token?.connect}`
    };
  }
  





// Headers with Refresh Credential
const headersWithRefreshCredential = async () => {
  const token = await TokenService.getLocalRefreshToken();

  return {
    ...defaultHeaders,
    Authorization: `Refresh ${token}`,
  };
};

// Headers Without Credential
const headersWithoutCredential = async () => {
  const token = await TokenService.getToken();

  return {
    ...defaultHeaders,
    Authorization: `${token}`,
  };
};

// Headers with Bearer Auth for File Upload
export const headersWithCredentialsFile = async () => {
  
  const { Authorization } = await headersWithCredentials();
  
  
  return {
    ...headersWithData, // Use headers with data for file upload
    Authorization,
  };
};

// Export all header-related functions
const AxiosHeaders = {
  headersWithCredentials,
  headersWithCredentialsFile,
  headersWithoutCredential,
  headersWithRefreshCredential,
  headerNormal,
  
  headersWithData, // Export headers with data
};

export default AxiosHeaders;