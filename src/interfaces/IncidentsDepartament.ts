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




export const LogTypeColors: Record<LogTypes, string> = {
    [LogTypes.q_ab]: "#C0C0C0",  // Red
    [LogTypes.q_re]: "#808080",  // Green
    [LogTypes.q_d]: "#3357FF",   // Blue
    [LogTypes.q_as]: "#FF0000",  // Yellow
    [LogTypes.q_n]: "#50C878",   // Lavender
    [LogTypes.q_ni]: "#FFDAB9",   // Cyan
    [LogTypes.q_id]: "#FFA500",   // Orange
    [LogTypes.q_di]: "#800080",   // Purple
    [LogTypes.q_vc]: "#40E0D0",   // Pink
    [LogTypes.q_in]: "#8B4513",   // Brown
    [LogTypes.q_m]: "#D3D3D3",    // Light Gray
    [LogTypes.q_rt]: "#FF5733",   // Silver
    [LogTypes.q_fl]: "#DAA520",   // Teal
    [LogTypes.q_pj]: "#FFD700",   // Gold
    
    // Ensure there are no duplicates
};

export enum DaysWeek {
    mo = "LU",
    tu = "MA",
    we = "MI",
    th = "JU",
    fr = "VI",
    sa = "SA",
    su = "DO",
   
}


