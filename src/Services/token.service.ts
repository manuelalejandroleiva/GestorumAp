
import * as SecureStore from "expo-secure-store";


class TokenService {
  async  getLocalRefreshToken(): Promise<string | null> {
    try {
      const tokenObject = await SecureStore.getItemAsync('user');
      const tokenString:any = JSON.parse(String(tokenObject));
      return tokenString.refreshToken;
  } catch (error) {
      
      return null;
  }
}


async  getfullRefreshToken(): Promise<any | null> {
  try {
    const tokenObject = await SecureStore.getItemAsync('user');
    const tokenString:any = JSON.parse(String(tokenObject));
    return tokenString;
} catch (error) {
    
    return null;
}
}

 

  async getToken(): Promise<string | null> {
    try {
      const tokenObject = (await SecureStore.getItemAsync('user'));
      const tokenString:any = JSON.parse(String(tokenObject));
      return tokenString.accessToken;
  } catch (error) {
      return null;
  }
  }
  async getFullToken(): Promise<any | null> {
    try {
      const tokenObject = (await SecureStore.getItemAsync('user'));
      const tokenString:any = JSON.parse(String(tokenObject));
      return tokenString;
  } catch (error) {
      return null;
  }
  }

  async updateLocalAccessToken(token:any): Promise<void> {
    
    const tokenString:any = JSON.parse(String(token));
    //tokenString.accessToken = token;
    await SecureStore.setItemAsync('user', JSON.stringify(tokenString))
  }

 async updateLocalRefreshToken(token: any): Promise<void> {
    //@ts-ignore
    
    const tokenString:AuthResponse = JSON.parse(String(token));
    //tokenString.refreshToken = token;
    await SecureStore.setItemAsync('user', JSON.stringify(tokenString))
  }


  async getUser(): Promise<any | null> {
    const token=(await SecureStore.getItemAsync('user'))
    const tokenString:any = JSON.parse(String(token));
    //@ts-ignore
    return tokenString.user;
  }

 
 async setToken(user: any): Promise<void> {
    //localStorage.setItem("user", JSON.stringify(user));
    await SecureStore.setItemAsync('user', JSON.stringify(user))
  }


  async setFilter(user: any): Promise<void> {
    //localStorage.setItem("user", JSON.stringify(user));
    await SecureStore.setItemAsync('Filter', JSON.stringify(user))
  }


  async getFilter(): Promise<any | null> {
    try {
      const filter = (await SecureStore.getItemAsync('Filter'));
      const filterResponse:any = JSON.parse(String(filter));
      return filterResponse;
  } catch (error) {
      return null;
  }
  }


  // async TokenRefresh(
               
  //   ): Promise<AxiosResponse<Datum[]>> {
        
  //       return await ApiService.api.get(`inventory/all`,{
          
  //         headers:(await AxiosHeaders.headersWithCredentials())
          
  //       });
  //     }


 





  async removeInfoData(): Promise<void> {
    await  SecureStore.deleteItemAsync('data')
      
    }
 async removeToken(): Promise<void> {
  await  SecureStore.deleteItemAsync('user')
    
  }
}

const singleton = new TokenService();
export default singleton;