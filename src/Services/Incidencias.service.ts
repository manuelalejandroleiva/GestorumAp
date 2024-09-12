import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import { CostoCentro, IncidenciasInterface } from "../interfaces/IncidenciasInterface";

class IncidenciasService {

    async getIncidencias(): Promise<AxiosResponse<IncidenciasInterface>> {
        try {
            const response = await ApiService.api2.get('/incidents_information', {
                headers: (await AxiosHeaders.headersWithCredentials())
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }
    }

    async getIncidenciasCentroCosto(): Promise<AxiosResponse<CostoCentro>> {
        try {
            const response = await ApiService.api2.get('/incidents_by_profit_center', {
                headers: (await AxiosHeaders.headersWithCredentials())
            });
            return response;
            
        } catch (error) {
            //@ts-ignore
            throw new Error(error.message)
            
        }
    }


}

const singleton = new IncidenciasService();
export default singleton;