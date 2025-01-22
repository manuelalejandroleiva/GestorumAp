import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import { Attendance } from "../interfaces/AttendanceInterface";

class AttendanceService {


    async getTodayAssistance(): Promise<AxiosResponse<Attendance>> {
        try {
            const response = await ApiService.api2.get('/today_assistances', {
                headers: (await AxiosHeaders.headersWithCredentials())
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }

        

    }

}


const singleton = new AttendanceService();
export default singleton;