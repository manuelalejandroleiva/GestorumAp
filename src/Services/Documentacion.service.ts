import { Axios, AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import FirmaServices from "./Firma.service"

import { Documentacion, DocumentacionId, DocumentacionPayload, DocumentResponse } from "../interfaces/DocumentacionInterface";

class DocumentacionService {


    async getDocumentation(documentacion:DocumentacionId): Promise<AxiosResponse<Documentacion>> {
        
        try {
            const response = await ApiService.api2.get('/employee_documents', {
                headers: (await AxiosHeaders.headersWithCredentials()),
                params:documentacion
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }

        

    }


    async postDocuments(data: FormData): Promise<AxiosResponse<DocumentResponse>> {
        try {
            const api = await FirmaServices.getApi(); // Ensure you get the initialized API instance
            const response = await api.post(`/service/upload_document`, data, {
                headers: await AxiosHeaders.headersWithCredentialsFile()
            });
            return response;
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message);
        }
    }

}


const singleton = new DocumentacionService();
export default singleton;