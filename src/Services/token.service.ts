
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


  async updateLocalAccessToken(token: TOkenData): Promise<void> {
    // Directly stringify the token object if it's already in the correct format
    
    try {
      // Obtener el token existente en AsyncStorage
      const tokenstore = await AsyncStorage.getItem('user');
  
      // Si no hay token almacenado o el nuevo token es diferente, actualizarlo
      if (!tokenstore || JSON.parse(tokenstore).token !== token.token) {
        // Actualiza el token en AsyncStorage
        await AsyncStorage.setItem('user', JSON.stringify(token));
        console.log("Token actualizado y almacenado correctamente.");
      } else {
        await AsyncStorage.setItem('user', JSON.stringify(token));
      }
  
      
    } catch (error) {
      console.error("Error al actualizar el token en AsyncStorage:", error);
    }


  }






  async setToken(user: TOkenData): Promise<void> {
    try {
      // Obtener el token existente en AsyncStorage
      const tokenstore = await AsyncStorage.getItem('user');
  
      // Si no hay token almacenado o el nuevo token es diferente, actualizarlo
      if (!tokenstore || JSON.parse(tokenstore).token !== user.token) {
        // Actualiza el token en AsyncStorage
        await AsyncStorage.setItem('user', JSON.stringify(user));
        console.log("Token actualizado y almacenado correctamente.");
      } else {
        console.log("El token ya está actualizado.");
      }
  
      
    } catch (error) {
      console.error("Error al actualizar el token en AsyncStorage:", error);
    }


  }






  async removeToken(): Promise<void> {

    await AsyncStorage.removeItem('user');

  }
}

const singleton = new TokenService();
export default singleton;
