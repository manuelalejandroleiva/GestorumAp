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
    q_as = "A",
    q_n = "N",
    q_ni = "NI",
    q_di = "V",
    q_id = "DI",
    q_vc = "IN",
    q_in = "M",
    q_m = "DT",
    q_rt = "FL",
    q_fl = "PJ",
    q_pj = "PG",
    q_pg = "PG",
    q_ca = "CA",  // Nuevo
    q_do = "DO",  // Nuevo
    q_e = "E",    // Nuevo
    q_f = "F",    // Nuevo
    q_fi = "FI",  // Nuevo
    q_fj = "FJ",  // Nuevo
    q_he = "HE",  // Nuevo
    q_i = "I",    // Nuevo
    q_jc = "JC",  // Nuevo
    q_ji = "JI",  // Nuevo
    q_jr = "JR",  // Nuevo
    q_mc = "MC",  // Nuevo
    q_mr = "MR",  // Nuevo
    q_md = "MD",  // Nuevo
    q_jj = "JJ",  // Nuevo
    q_ph = "PH",  // Nuevo
    q_pt = "PT",  // Nuevo
    q_re2 = "RE"  // Nuevo (usé `q_re2` para evitar duplicado con `q_re = "D"`)
}


export const LogTypeColors: Record<LogTypes, string> = {
    [LogTypes.q_ab]: "#C0C0C0",  // Red
    [LogTypes.q_re]: "#808080",  // Green
    [LogTypes.q_d]: "#3357FF",   // Blue
    [LogTypes.q_n]: "#50C878",   // Lavender
    [LogTypes.q_ni]: "#FFDAB9",  // Cyan
    [LogTypes.q_id]: "#FFA500",  // Orange
    [LogTypes.q_di]: "#800080",  // Purple
    [LogTypes.q_vc]: "#40E0D0",  // Pink
    [LogTypes.q_in]: "#8B4513",  // Brown
    [LogTypes.q_m]: "#D3D3D3",   // Light Gray
    [LogTypes.q_rt]: "#FF5733",  // Silver
    [LogTypes.q_fl]: "#DAA520",  // Teal
    [LogTypes.q_pj]: "#FFD700",  // Gold
    

    // New entries
    [LogTypes.q_ca]: "#708090",  // Slate Gray
    [LogTypes.q_do]: "#4682B4",  // Steel Blue
    [LogTypes.q_e]: "#6B8E23",   // Olive Drab
    [LogTypes.q_f]: "#CD5C5C",   // Indian Red
    [LogTypes.q_fi]: "#9ACD32",  // Yellow Green
    [LogTypes.q_fj]: "#D2691E",  // Chocolate
    [LogTypes.q_he]: "#FF7F50",  // Coral
    [LogTypes.q_i]: "#5F9EA0",   // Cadet Blue
    [LogTypes.q_jc]: "#8A2BE2",  // Blue Violet
    [LogTypes.q_ji]: "#B0C4DE",  // Light Steel Blue
    [LogTypes.q_jr]: "#7B68EE",  // Medium Slate Blue
    [LogTypes.q_mc]: "#BC8F8F",  // Rosy Brown
    [LogTypes.q_mr]: "#B8860B",  // Dark Goldenrod
    [LogTypes.q_md]: "#468499",  // Light Sea Green
    [LogTypes.q_jj]: "#87CEFA",  // Light Sky Blue
    [LogTypes.q_ph]: "#FF4500",  // Orange Red
    [LogTypes.q_pt]: "#556B2F",  // Dark Olive Green
    [LogTypes.q_re2]: "#B22222", // Firebrick (for RE)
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


