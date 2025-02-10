import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import { AuthInput, MessageSuccess } from "../interfaces/AuthInterfaces";

class AuthService {
  async login(input: AuthInput): Promise<AxiosResponse<MessageSuccess> | null> {
    try {
      const response = await ApiService.api.post<MessageSuccess>('/login', input);
      return response;
    } catch (error) {
      console.error('Error during login:', error);
      return null; // Return null in case of an error
    }
  }
}

const singleton = new AuthService();
export default singleton;