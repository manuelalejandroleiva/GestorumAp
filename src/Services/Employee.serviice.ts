import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import MapApiService from "./googleApi.service";
import AxiosHeaders from "./axiosheaders.service";
import { ResponseData } from "../interfaces/EmployeeInterface";
import { FacialDataWrapper, LocationInterfaces, MessagePost, PickFacialWrapper, RegistrarAttendance } from "../interfaces/FacialInterface";

class EmployeeService {
    async getEmployees(): Promise<AxiosResponse<ResponseData>> {
        // Make the API call and wait for the response
        const response = await ApiService.api2.get<ResponseData>('/facial/employees', {
            headers: (await AxiosHeaders.headersWithCredentials())
        });

        // Return the response
        return response;
    }
    // Post the facial recognition
    async addFaces(facial: FacialDataWrapper): Promise<AxiosResponse<MessagePost>> {


        const response = await ApiService.api2.post('/facial/register', facial, {
            headers: (await AxiosHeaders.headersWithCredentials())
        });
        return response;

    }

    // Read the facial recognition
    async readFaces(facial: PickFacialWrapper): Promise<AxiosResponse<MessagePost>> {
        try {
            const response = await ApiService.api2.post('/facial/read', facial, {
                headers: (await AxiosHeaders.headersWithCredentials())
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }

        

    }


    async registerAttendance(facial: RegistrarAttendance): Promise<AxiosResponse<MessagePost>> {
        try {
            const response = await ApiService.api2.post('/post_reading_assistance', facial, {
                headers: (await AxiosHeaders.headersWithCredentials())
            });
            return response;
        } catch (error) {

            // Rethrow the error to let the caller handle it
            //@ts-ignore
            throw new Error(error.message);
        }
    }

    async getFacial(): Promise<AxiosResponse<LocationInterfaces>> {
        try {
            const response = await MapApiService.api.post(`/geolocate?key=${process.env.API_KEY_GEOLOCATION}`, {});
            return response;
        } catch (error) {

            // Rethrow the error to let the caller handle it
            //@ts-ignore
            throw new Error(error.message);
        }

    }



}

// Create a singleton instance of the service
const singleton = new EmployeeService();
export default singleton;