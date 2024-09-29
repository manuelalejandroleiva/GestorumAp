import {  AxiosResponse } from "axios";
import AxiosHeaders from "./axiosheaders.service";
import FirmaServices from './Firma.service'
import { PayloadSignature, ResponseSignature } from "../interfaces/EnrolleEmployeeInterface";

class FirmaServiceActions {


    async postSignature(data:PayloadSignature): Promise<AxiosResponse<ResponseSignature>> {
        try {
            const api = await FirmaServices.getApi(); // Ensure you get the initialized API instance
            const response = await api.post(`/service/upload_employee`,data,{
                headers:await AxiosHeaders.headersWithCredentials()
            })
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }

        

    }
}


const singleton = new FirmaServiceActions();
export default singleton;