import axios, { AxiosInstance } from 'axios';
import TokenService from '@/src/Services/token.service';
import { decode as base64Decode } from 'base-64';
import Toast from 'react-native-toast-message';

async function getURlBASe(): Promise<string> {
    const token = await TokenService.getFullToken();
    return `${process.env.API_PROTOCOL}` + base64Decode(token?.connect as string);
}

class FirmaApiService {
    api: AxiosInstance | null = null; // Initialize as null

    constructor() {
        this.initializeApi();
    }

    private async initializeApi() {
        try {
            const baseUrl = await getURlBASe();
            
            this.api = axios.create({
                baseURL: baseUrl || process.env.API_SIGNATURE,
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

    public async getApi(): Promise<AxiosInstance> {
        // Wait until the API is initialized
        if (!this.api) {
            await this.initializeApi(); // Ensure initialization
        }
        return this.api as AxiosInstance;
    }
}

const singleton = new FirmaApiService();
export default singleton;