interface DataInput{
    email:string,
    password:string
}


export interface AuthInput{
    user:DataInput
}


export interface User {

  id:              number;
  email:           string;
  active:          boolean;
  imei:            string;
  block_imei:      boolean;
  connect:         string;
  employee_id:     null;
  auto_check:      number;
  photo:           string;
  employee_number: string;
  fullname:        string;
    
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