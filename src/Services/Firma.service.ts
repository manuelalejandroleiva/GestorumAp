import axios, { AxiosInstance } from "axios";
import TokenService from "@/src/Services/token.service";
import { decode as base64Decode } from 'base-64';

async function getURlBASe(): Promise<string> {
    const token = await TokenService.getFullToken();
    return `${process.env.API_PROTOCOL}` + base64Decode(token?.connect as string) ;
}

class FirmaApiService {
    //@ts-ignore
    api: AxiosInstance ; // Inicializar con null
    
    constructor() {
        this.initializeApi();
    }

    private async initializeApi() {
        try {
            // Esperar a que getURlBASe() se resuelva
            const baseUrl = await getURlBASe();
            // console.log('Base URL:', baseUrl); // Imprimir la URL base en la consola
            
            // Configurar axios con la URL base
            this.api = axios.create({
                baseURL: baseUrl,
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
            });
        } catch (error) {
            console.log('Error al inicializar el API:', error);
        }
    }
}

const singleton = new FirmaApiService();
export default singleton;