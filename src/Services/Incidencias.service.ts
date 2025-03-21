import { Axios, AxiosResponse } from "axios";
import ApiService from "./api.service";
import AxiosHeaders from "./axiosheaders.service";
import { ProfitCenter, IncidentsInterface, PayloadIncidencias, IncidenciasList, LastIncidenceId, IncidenciasLast, IncidenciasListData } from "../interfaces/IncidenciasInterface";
import { IncidentsDepartament } from "../interfaces/IncidentsDepartament";

class IncidenciasService {

    async Incidents(): Promise<AxiosResponse<IncidentsInterface>> {
        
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
        
        const headers = await AxiosHeaders.headersWithCredentials()
        console.log(headers)
        
        try {
            const response = await ApiService.api2.get<any>('/incidents_by_profit_center', {
                headers: headers,
                withCredentials:true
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




    async EmployeesGet(): Promise<AxiosResponse<IncidenciasList>> {

        try {
            //@ts-ignore
            const response = await ApiService.api2.get('/employees_incidents', {
                headers: (await AxiosHeaders.headersWithCredentials())
                
            });
            return response;

        } catch (error) {
            
            //@ts-ignore
                    
            throw new Error(error.message)

        }
    }


    async EmployeesGetLastIncidence(data:LastIncidenceId): Promise<AxiosResponse<IncidenciasLast>> {

        try {
            //@ts-ignore
            const response = await ApiService.api2.get('/last_incidents', {
                headers: (await AxiosHeaders.headersWithCredentials()),
                params:data
                
            });
            return response;

        } catch (error) {
            
            //@ts-ignore
            throw new Error(error.message)

        }
    }


    async EmployeesGetAllIncidence(): Promise<AxiosResponse<IncidenciasListData>> {

        try {
            //@ts-ignore
            const response = await ApiService.api2.get('/incidents_list', {
                headers: (await AxiosHeaders.headersWithCredentials()),
               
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