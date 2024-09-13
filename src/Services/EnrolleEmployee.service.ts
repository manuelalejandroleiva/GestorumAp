import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import {  EmployeeRolleInterface } from "../interfaces/EnrolleEmployeeInterface";

class EnrolleEmployee {

    async getEnrolleEmployees(): Promise<AxiosResponse<EmployeeRolleInterface>> {
        // Make the API call and wait for the response
        const response = await ApiService.api2.get<EmployeeRolleInterface>('', {
            headers: (await AxiosHeaders.headersWithCredentials())
        });

        // Return the response
        return response;
    }
}