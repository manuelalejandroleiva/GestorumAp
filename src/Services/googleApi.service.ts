import axios, { AxiosInstance } from "axios";


const urlBase = process.env.API_GEOLOCATION;


class MapApiService {
    api: AxiosInstance;

    constructor() {
        this.api = axios.create({
            baseURL: urlBase,
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
        });



    }



}

const singleton = new MapApiService();
export default singleton;
