import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import {  AuthInput, Response } from "../interfaces/AuthInterfaces";


class AuthService {
    async login(input: AuthInput): Promise<AxiosResponse<any>> {
        const response = await ApiService.api.post<any>('/login', input);
        return response;
      }

}
const singleton = new AuthService();
export default singleton