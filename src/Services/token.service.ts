
import * as SecureStore from "expo-secure-store";
import { TOkenData } from "../interfaces/AuthInterfaces";
import AsyncStorage from "@react-native-async-storage/async-storage";




class TokenService {
  async getLocalRefreshToken(): Promise<string | null> {
    try {
      const tokenObject = await AsyncStorage.getItem('user');
      if (tokenObject) {
        const tokenString: any = JSON.parse(tokenObject);
        return tokenString.refreshToken || null;
      }
      return null;
    } catch (error) {
      console.error('Error getting local refresh token', error);
      return null;
    }
  }

  async getFullRefreshToken(): Promise<any | null> {
    try {
      const tokenObject = await AsyncStorage.getItem('user');
      if (tokenObject) {
        const tokenString: any = JSON.parse(tokenObject);
        return tokenString || null;
      }
      return null;
    } catch (error) {
      console.error('Error getting full refresh token', error);
      return null;
    }
  }

  async getToken(): Promise<string | null> {
    try {
      const tokenObject = await AsyncStorage.getItem('user');
      if (tokenObject) {
        const tokenString: any = JSON.parse(tokenObject);
        return tokenString.accessToken || null;
      }
      return null;
    } catch (error) {
      console.error('Error getting token', error);
      return null;
    }
  }

  async getFullToken(): Promise<TOkenData | null> {
    try {
      const tokenObject = await AsyncStorage.getItem('user');
      if (tokenObject) {
        const tokenString: any = JSON.parse(tokenObject);
        return tokenString || null;
      }
      return null;
    } catch (error) {
      console.error('Error getting full token', error);
      return null;
    }
  }

  async updateLocalAccessToken(token: TOkenData): Promise<void> {
    try {
      const existingToken = await AsyncStorage.getItem('user');
      if (existingToken) {
        const tokenString: any = JSON.parse(existingToken);
        tokenString.accessToken = token.token;
        await AsyncStorage.setItem('user', JSON.stringify(tokenString));
      }
    } catch (error) {
      console.error('Error updating access token', error);
    }
  }

  async updateLocalRefreshToken(token: TOkenData): Promise<void> {
    try {
      const existingToken = await AsyncStorage.getItem('user');
      if (existingToken) {
        const tokenString: any = JSON.parse(existingToken);
        tokenString.refreshToken = token.token;
        await AsyncStorage.setItem('user', JSON.stringify(tokenString));
      }
    } catch (error) {
      console.error('Error updating refresh token', error);
    }
  }

  async getUser(): Promise<any | null> {
    try {
      const token = await AsyncStorage.getItem('user');
      if (token) {
        const tokenString: any = JSON.parse(token);
        return tokenString.user || null;
      }
      return null;
    } catch (error) {
      console.error('Error getting user', error);
      return null;
    }
  }

  async setToken(user: TOkenData): Promise<void> {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      console.error('Error setting token', error);
    }
  }

  async setFilter(user: any): Promise<void> {
    try {
      await AsyncStorage.setItem('Filter', JSON.stringify(user));
    } catch (error) {
      console.error('Error setting filter', error);
    }
  }

  async getFilter(): Promise<any | null> {
    try {
      const filter = await AsyncStorage.getItem('Filter');
      if (filter) {
        const filterResponse: any = JSON.parse(filter);
        return filterResponse || null;
      }
      return null;
    } catch (error) {
      console.error('Error getting filter', error);
      return null;
    }
  }

  async removeInfoData(): Promise<void> {
    try {
      await AsyncStorage.removeItem('data');
    } catch (error) {
      console.error('Error removing info data', error);
    }
  }

  async removeToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error('Error removing token', error);
    }
  }
}

const singleton = new TokenService();
export default singleton;
