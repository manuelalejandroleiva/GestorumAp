export interface EmployeeRolleInterface {
    success: boolean;
    data:    EmployeeEnrolle[];
}

export interface EmployeeEnrolle {
    id:           number;
    fullname:     string;
    photo:        string;
    has_enrolled: boolean;
}



export interface PayloadSignature{
    sign:string,
    id:number,
    key:string,
    avatar:string
  }


export interface ResponseSignature{
    payload:string,
    success:boolean
}