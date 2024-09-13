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
