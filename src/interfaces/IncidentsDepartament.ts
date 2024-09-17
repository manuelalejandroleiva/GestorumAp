export interface IncidentsDepartament {
    success: boolean;
    data:    Data;
}

export interface Data {
    start_date:           Date;
    end_date:             Date;
    days:                 string[];
    days_short:           string[];
    department_work_name: string;
    sub_department_crews: SubDepartmentCrew[];
    is_run:               boolean;
    is_check_meal:        boolean;
}

export interface SubDepartmentCrew {
    sub_department_crew_name: string;
    employees:                Employee[];
}

export interface Employee {
    enterprise_name:   string;
    enterprise_id:     number;
    employee_num:      string;
    id:                number;
    employee_name:     string;
    employee_photo:    string;
    wh:                number;
    employee_schedule: string;
    schedule_days:     ScheduleDay[];
}

export interface ScheduleDay {
    et:          string;
    mst:         string;
    met:         string;
    dept:        string;
    eh_et:       string;
    eh_dept:     string;
    q:           Q;
    is_rest_day: IsRESTDay;
    date:        Date;
}

export enum IsRESTDay {
    N = "n",
    Y = "y",
}

export enum Q {
    Empty = "",
    QRe = "q_re",
}
