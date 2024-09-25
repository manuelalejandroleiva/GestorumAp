import axios, { AxiosInstance } from 'axios';
import TokenService from '@/src/Services/token.service';
import { decode as base64Decode } from 'base-64';
import Toast from 'react-native-toast-message';

async function getURlBASe(): Promise<string> {
    const token = await TokenService.getFullToken();
    return `${process.env.API_PROTOCOL}` + base64Decode(token?.connect as string);
}

class FirmaApiService {
    //@ts-ignore
    api: AxiosInstance; // Initialize with null

    constructor() {
        this.initializeApi();
    }

    private async initializeApi() {
        try {
            // Wait for getURlBASe() to resolve
            const baseUrl = await getURlBASe();
            
            
            // Configure axios with the base URL
            this.api = axios.create({
                baseURL: baseUrl,
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            });
        } catch (error) {
            
            Toast.show({
                type: 'error',
                position: 'bottom',
                text1: 'Error initializing API',
                text2: (error as Error).message,
            });
        }
    }
}

const singleton = new FirmaApiService();
export default singleton;