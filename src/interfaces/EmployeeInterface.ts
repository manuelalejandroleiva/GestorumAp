export  interface Employee {
    id: number;
    fullname: string;
    employee_number: string;
    photo: string;
    facial: boolean;
}



export interface ResponseListInterface {
    employee_number: string;
    facial:          boolean;
    fullname:        string;
    id:              number;
    photo:           string;
}

export interface ResponseData {
    success: boolean;
    data: {
        with_facial: Employee[];
        without_facial: Employee[];
    };
    error:string
}

