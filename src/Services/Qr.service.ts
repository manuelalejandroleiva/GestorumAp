import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import { CombinedResponse, DataEmployee, PayloadReadingAsistance, QrInterface, ResponseEmployee } from "../interfaces/QrInterface";

class QrService {

    async postEmployeeData(data:QrInterface):Promise<AxiosResponse<DataEmployee>>{
        
        try {
            const response = await ApiService.api2.post('/employee_data',data,{
                headers: (await AxiosHeaders.headersWithCredentials()),
                
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }
    }
    async postReadingAssistance(data:PayloadReadingAsistance):Promise<AxiosResponse<CombinedResponse>>{
        
        try {
            const response = await ApiService.api2.post('/post_reading_assistance',data,{
                headers: (await AxiosHeaders.headersWithCredentials()),
                validateStatus: (status) => {
                    return status >= 200 && status <= 500; // default
                  },
                
            });
            // console.log(response)
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }
    }


    async searchingPersons(data:string):Promise<AxiosResponse<ResponseEmployee>>{
        try {
            const response = await ApiService.api2.get(`/search_employees?q=${data}`,{
                headers: (await AxiosHeaders.headersWithCredentials()),
                validateStatus: (status:number) => {
                    return status >= 200 && status <= 500; // default
                  },
                
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }
    }
}


const singleton = new QrService();
export default singleton;