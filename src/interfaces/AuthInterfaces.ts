interface DataInput{
    email:string,
    password:string
}


export interface AuthInput{
    user:DataInput
}


export interface User {
    active: boolean;
    auto_check: number;
    block_imei: boolean;
    connect: string;
    email: string;
    employee_id: number | null;
    employee_number: string;
    fullname: string;
    id: number;
    imei: string;
    photo: string;
  }
  
export interface Data {
    token: string;
    user: User;
  }

  export interface Error{
    success:boolean,
    error:string
  }
  
 export  interface Response {
    data: Data;
    message: string;
    success: boolean;
  }

  export interface TOkenData{
    token:string,
    connect:string,
    user?:User
  }

  type Responses = Response;