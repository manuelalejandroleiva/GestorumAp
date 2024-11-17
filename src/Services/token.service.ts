import * as SecureStore from 'expo-secure-store';
import { TOkenData } from '../interfaces/AuthInterfaces';
import axios from 'axios';

class TokenService {
  async getFullToken(): Promise<TOkenData | null> {
    const tokenObject = await SecureStore.getItemAsync('user');
    if (tokenObject) {
      const tokenString: TOkenData = JSON.parse(tokenObject);
      return tokenString || null;
    }
    return null;
  }

  async updateLocalAccessToken(token: TOkenData): Promise<void> {
    await SecureStore.setItemAsync('user', JSON.stringify(token));
  }

  async setToken(user: TOkenData): Promise<void> {
    
    const tokenObject = await SecureStore.getItemAsync('user');
    const tokenString: TOkenData = tokenObject ? { ...JSON.parse(tokenObject), ...user } : user;
    await SecureStore.setItemAsync('user', JSON.stringify(tokenString));
    axios.defaults.headers.common['Authorization'] = `Bearer ${user.token}`;
  }

  async removeToken(): Promise<void> {
    await SecureStore.deleteItemAsync('user');
  }
}

const singleton = new TokenService();
export default singleton