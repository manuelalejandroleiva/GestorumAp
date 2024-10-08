import { AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import { ProfitCenter, IncidentsInterface, PayloadIncidencias } from "../interfaces/IncidenciasInterface";
import { IncidentsDepartament } from "../interfaces/IncidentsDepartament";

class IncidenciasService {

    async Incidents(): Promise<AxiosResponse<IncidentsInterface>> {
        console.log((await AxiosHeaders.headersWithCredentials()))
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

    async IncidentsProfitCenter(): Promise<AxiosResponse<ProfitCenter>> {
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


    async IncidentsGet(data: PayloadIncidencias): Promise<AxiosResponse<IncidentsDepartament>> {

        try {
            //@ts-ignore
            const response = await ApiService.api2.get('/incidents', {
                headers: (await AxiosHeaders.headersWithCredentials()),
                params:data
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