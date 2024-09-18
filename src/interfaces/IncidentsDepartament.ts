export interface IncidentsDepartament {
    success: boolean;
    data: DataIncidencias;
}

export interface DataIncidencias {
    start_date: Date;
    end_date: Date;
    days: string[];
    days_short: string[];
    department_work_name: string;
    sub_department_crews: SubDepartmentCrew[];
    is_run: boolean;
    is_check_meal: boolean;
}

export interface SubDepartmentCrew {
    sub_department_crew_name: string;
    employees: Employee[];
}

export interface Employee {
    enterprise_name: string;
    enterprise_id: number;
    employee_num: string;
    id: number;
    employee_name: string;
    employee_photo: string;
    wh: number;
    employee_schedule: string;
    schedule_days: ScheduleDay[];
}

export interface ScheduleDay {
    et: string;
    mst: string;
    met: string;
    dept: string;
    eh_et: string;
    eh_dept: string;
    q: Q;
    is_rest_day: IsRESTDay;
    date: Date;
}

export enum IsRESTDay {
    N = "n",
    Y = "y",
}

export enum Q {
    Empty = "",
    QRe = "q_re",
}


export enum LogTypes {
    q_ab = "A",
    q_re = "D",
    q_d = "R",
    q_as = "NRS",
    q_n = "NI",
    q_ni = "JI",
    q_id = "DI",
    q_di = "V",
    q_vc = "IN",
    q_in = "M",
    q_m = "DT",
    q_rt = "FL",
    q_fl = "PJ",
    q_pj = "PG",
    q_pg = "PG"
}


export enum DaysWeek {
    mo = "LU",
    tu = "MA",
    we = "MI",
    th = "JU",
    fr = "VI",
    sa = "SA",
    su = "DO",
   
}


