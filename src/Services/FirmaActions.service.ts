import { AxiosResponse } from "axios";
import AxiosHeaders from "./axiosheaders.service";
import FirmaServices from './Firma.service'
import { Payload, PayloadSignature, ResponseSignature } from "../interfaces/EnrolleEmployeeInterface";
import { ModifyIncidentResponse } from "../interfaces/IncidenciasInterface";
import { ResponseIdentification } from "../interfaces/FacialInterface";

class FirmaServiceActions {


    async postSignature(data: PayloadSignature): Promise<AxiosResponse<ResponseSignature>> {
        try {
            const api = await FirmaServices.getApi(); // Ensure you get the initialized API instance
            const response = await api.post(`/service/upload_employee`, data, {
                headers: await AxiosHeaders.headersWithCredentials()
            })
            return response;

        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)

        }



    }



    async postMarkedImage(data: FormData): Promise<AxiosResponse<ResponseIdentification>> {
        
        try {
            const api = FirmaServices.getApi()
            const response = (await api).post(`/service/upload_identify`, data, {
                headers: await AxiosHeaders.headersWithCredentialsFile(),
                validateStatus: (status) => {
                    return status >= 200 && status <= 500; // default
                },
            })

            

            return response

        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)

        }
    }

    async modifyIncidence(data: FormData): Promise<AxiosResponse<ModifyIncidentResponse>> {
        try {
            const api = await FirmaServices.getApi(); // Ensure you get the initialized API instance
            const response = await api.post(`/service/upload_manifest`, data, {
                headers: await AxiosHeaders.headersWithCredentialsFile(),
                validateStatus: (status) => {
                    return status >= 200 && status <= 500; // default
                },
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
