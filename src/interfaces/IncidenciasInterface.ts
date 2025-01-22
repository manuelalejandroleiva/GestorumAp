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



export interface IncidenciasList {
    data:    DatumIncidenciasList[];
    success: boolean;
    error:string,
}

export interface LastIncidenceId{
    employee_id:number
}

export interface DatumIncidenciasList {
    employee_number: string;
    fullname:        string;
    id:              number;
    photo:           string;
}



export interface IncidenciasLast {
    success: boolean;
    error:string;
    data:    Data;
}

export interface Data {
    incidents: Incident[];
}

export interface Incident {
    id:                           number;
    employee_id:                  number;
    previous_incident_type_id:    null;
    incident_type_id:             number;
    accident_type_id:             null;
    date:                         Date;
    observations:                 string;
    user_id:                      number;
    hours_added:                  number;
    hours_subtracted:             number;
    hours_worked:                 number;
    extra_hours_added:            number;
    extra_hours_subtracted:       number;
    extra_hours_worked:           number;
    concept_id:                   null;
    inability_type_id:            null;
    inability_cause_id:           null;
    evidence_file_name:           null;
    evidence_content_type:        null;
    evidence_file_size:           number;
    evidence_updated_at:          null;
    created_at:                   Date;
    updated_at:                   Date;
    evidence2_file_name:          null;
    evidence2_content_type:       null;
    evidence2_file_size:          number;
    evidence2_updated_at:         null;
    inability_type:               null;
    risk_type:                    null;
    eh_double:                    boolean;
    eh_simple:                    boolean;
    eh_triple:                    boolean;
    history:                      string;
    department_work_id:           number;
    enterprise_id:                number;
    profit_center_id:             number;
    enterprise_branch_id:         number;
    eh_approved:                  number;
    subdepartment_id:             number;
    company_id:                   number;
    name:                         string;
    with_salary_gose:             number;
    letters:                      string;
    date_formatted:               string;
    incident_name:                string;
    user:                         string;
    previous_incident_name:       null;
    schedule_hours:               string;
    extra_hours_worked_formatted: string;
    hours_worked_formatted:       string;
    extra_hours_added_formatted:  string;
    extra_hours_exceded:          string;
    is_delete:                    boolean;
}


export interface IncidenciasListData {
    data:    Datum[];
    success: boolean;
}

export interface Datum {
    active:            boolean;
    amount:            number;
    amount_complement: null;
    color:             string;
    company_id:        null;
    created_at:        Date | null;
    description:       null | string;
    id:                number;
    is_complement:     boolean;
    is_delete:         boolean;
    is_worked_breaks:  boolean;
    letters:           string;
    name:              string;
    unit_time:         UnitTime;
    updated_at:        Date | null;
    with_salary_gose:  boolean;
}

export enum UnitTime {
    Dias = "Dias",
    Horas = "Horas",
}



export interface ModifyIncidentResponse {
    payload: ResponseIncident;
    success: boolean;
    error:string
}

export interface ResponseIncident {
    incident: IncidentResponse;
    message:  string;
}

export interface IncidentResponse {
    accident_type_id:          null;
    company_id:                number;
    concept_id:                null;
    created_at:                Date;
    date:                      string;
    date_formatted:            string;
    department_work_id:        number;
    eh_approved:               number;
    eh_double:                 boolean;
    eh_simple:                 boolean;
    eh_triple:                 boolean;
    employee_id:               number;
    enterprise_branch_id:      number;
    enterprise_id:             number;
    evidence2_content_type:    null;
    evidence2_file_name:       null;
    evidence2_file_size:       number;
    evidence2_updated_at:      null;
    evidence_content_type:     null;
    evidence_file_name:        null;
    evidence_file_size:        number;
    evidence_updated_at:       null;
    extra_hours_added:         number;
    extra_hours_subtracted:    number;
    extra_hours_worked:        number;
    history:                   string;
    hours_added:               number;
    hours_subtracted:          number;
    hours_worked:              number;
    id:                        number;
    inability_cause_id:        null;
    inability_type:            null;
    inability_type_id:         null;
    incident_name:             string;
    incident_type_id:          number;
    letters:                   string;
    observations:              string;
    previous_incident_type_id: null;
    profit_center_id:          number;
    risk_type:                 null;
    subdepartment_id:          number;
    updated_at:                Date;
    user:                      string[];
    user_id:                   number;
}




