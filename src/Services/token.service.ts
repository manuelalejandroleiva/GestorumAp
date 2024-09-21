
import * as SecureStore from "expo-secure-store";
import { TOkenData } from "../interfaces/AuthInterfaces";
import AsyncStorage from "@react-native-async-storage/async-storage";




class TokenService {




  async getFullToken(): Promise<TOkenData | null> {
    const tokenObject = await AsyncStorage.getItem('user');
    if (tokenObject) {
      const tokenString: any = JSON.parse(tokenObject);
      return tokenString || null;
    }
    return null;


  }


  async updateLocalAccessToken(token:TOkenData): Promise<void> {
    
    const tokenString:TOkenData = JSON.parse(String(token));
    //tokenString.accessToken = token;
    await SecureStore.setItemAsync('user', JSON.stringify(tokenString))
  }







  async setToken(user: TOkenData): Promise<void> {
    await AsyncStorage.setItem('user', JSON.stringify(user));

  }






  async removeToken(): Promise<void> {

    await AsyncStorage.removeItem('user');

  }
}

const singleton = new TokenService();
export default singleton;
