import { ReactNode } from "react"

interface NameLogo{
    name:string,
    gerencia:string,
    subgerencia:string
}



interface IncidenciasDias{
    dia:string,
    insidencia:ReactNode
}

interface PersonIncidencia{
    namePerson:string,
    picture:string,
    insidencias:IncidenciasDias[]

}

export interface Data{
    dataName:NameLogo,

    persondata:PersonIncidencia[]
    
}



export interface IncidentsInterface {
    success: boolean;
    data:    DataGRaph;
}

export interface DataGRaph {
    update_from_app:       boolean;
    update_manifest_app:   boolean;
    can_show_incidents:    boolean;
    docs_by_app:           boolean;
    company_process_model: CompanyProcessModel[];
    dates:                 Array<DateElement[] | null>;
    profit_centers:        ProfitCenter[];
}

export interface CompanyProcessModel {
    id:               number;
    company_id:       number;
    process_model_id: number;
    active:           boolean;
    initial_day:      number;
    created_at:       Date;
    updated_at:       Date;
    process_name:     string;
}

export interface DateElement {
    id:                       number;
    company_process_model_id: number;
    process_number:           null;
    initial_date:             Date;
    final_date:               Date;
    number_payment:           number;
    linked_process:           null;
    year_w:                   number;
    monthly_adjustment:       boolean;
}

export interface ProfitCenter {
    id:              number;
    name:            string;
    description:     string;
    budget:          string;
    account:         string;
    key:             string;
    employee_id:     null;
    customer_id:     null;
    initial_date:    Date;
    final_date:      Date;
    created_at:      Date;
    updated_at:      Date;
    active:          boolean;
    register_number: null;
    is_taxed:        boolean;
}


export interface ProfitCenter {
    success: boolean;
    data:    Datum[];
}

export interface Datum {
    id:        number;
    name:      string;
    incidents: Incident[];
}

export interface Incident {
    id:      number;
    total:   number;
    name:    string;
    letters: string;
}



export interface PieData{
    value:number,
    color:string,
    text:string
}
export interface LeyendInterface{
    color:string,
    name:string
}

export interface PieCharts{
    name:string,
    pieData:PieData[],
    leyend:LeyendInterface[]
}


export interface DataInterface{
    name:string,
    incidents:Incident[]
}



export interface DataModel {
    id?: number,
    name?: string
}



export interface  PayloadIncidencias{
    company_process_model_id:number,
    payment_period_id:number,
    profit_center_id:number
}

