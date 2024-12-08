export interface QrInterface {
    employee_number: string
}


export interface DataEmployee {
    success: boolean;
    data: DataEmpleado;
}

export interface DataEmpleado {
    id: number;
    first_name: string;
    paternal_last_name: string;
    maternal_last_name: string;
    sex: string;
    blood_type: string;
    rfc: string;
    curp: string;
    address_1: string;
    ext_number: string;
    address_2: string;
    city: null;
    nationality: string;
    zip: string;
    phone: string;
    emergency_phone: string;
    civil_status: string;
    enterprise_id: number;
    enterprise_branch_id: string;
    active: boolean;
    social_insurance: string;
    bank_card_number: string;
    bank_name: null;
    job_id: number;
    hourly_salary: null;
    daily_fee: number;
    daily_salary: number;
    imss_salary: number;
    birth_date: Date;
    contract_date: Date;
    end_contract_date: null;
    admission_date: Date;
    date_of_admission: Date;
    first_admission_date: Date;
    disable_date: null;
    employee_number: string;
    department_work_id: number;
    subdepartment_id: number;
    sub_department_crew_id: number;
    bonus: number;
    concept_id: null;
    created_at: Date;
    updated_at: Date;
    photo_file_name: string;
    photo_content_type: string;
    photo_file_size: number;
    photo_updated_at: Date;
    signature_file_name: string;
    signature_content_type: string;
    signature_file_size: number;
    signature_updated_at: Date;
    card_front_file_name: string;
    card_front_content_type: string;
    card_front_file_size: number;
    card_front_updated_at: Date;
    card_back_file_name: string;
    card_back_content_type: string;
    card_back_file_size: number;
    card_back_updated_at: Date;
    pupilage: string;
    company_process_model_id: number;
    document_delivery_date: Date;
    schedule_id: number;
    vetoed_type_id: null;
    vetoed_description: string;
    upper_size: string;
    lower_size: string;
    shoe_size: string;
    uniform_delivery_date: Date;
    pay_taxes: boolean;
    school_name: string;
    bank_id: number;
    bank_account_number: string;
    level_employee_id: number;
    city_id: number;
    state_id: number;
    contract_id: number;
    regimen_type_id: number;
    email: string;
    int_number: string;
    country_id: number;
    locations: string;
    valid_rfc: string;
    bonus_assistance: null;
    bonus_storeroom: null;
    infonavit: number;
    infonavit_number: string;
    bank_account_number_tax: null;
    enterprise_taxed_id: null;
    fonacot_client: null;
    salary_type: string;
    date_imss_salary: Date;
    enterprise_employer_registration_id: number;
    employee_type: string;
    medical_unit: string;
    idse_flag: number;
    sua_flag: number;
    sua_flag_affiliate: number;
    employee_imss_type: string;
    imss_working_day: string;
    has_saving_fund: boolean;
    enterprise_second: null;
    fixed_bonu: null;
    fixed_discount: null;
    mix_salary: null;
    zone_type: number;
    date_of_change: Date;
    state_of_birth: number;
    is_stamped: boolean;
    is_foreign: boolean;
    contract_days: null;
    contact_name: string;
    payment_type: number;
    opus_register_id: null;
    clabe: string;
    pay_complement: boolean;
    actual_country_id: number;
    actual_state_id: null;
    actual_city_id: null;
    actual_locations: string;
    actual_address_2: string;
    actual_zip: string;
    actual_address_1: string;
    actual_ext_number: string;
    actual_int_number: string;
    fullname: string;
    enterprise_logo: string;
    enterprise_name: string;
    department_work: string;
    profit_name: string;
    sub_department_crew: string;
    job: string;
    photo_url: string;
    check_address: boolean;
    reading_assistances: ReadingAssistance[];
    payment_periods: PaymentPeriod[];
    payment_periods_opened: PaymentPeriod[];
    days_after_last_payment: number;
    schedule: Schedule;
}

export interface PaymentPeriod {
    id: number;
    company_process_model_id: number;
    process_number: null;
    initial_date: Date;
    final_date: Date;
    number_payment: number;
    linked_process: null;
    year_w: number;
    monthly_adjustment: boolean;
}

export interface ReadingAssistance {
    cause: string;
    registration_time: null;
}

export interface Schedule {
    id: number;
    company_branch_id: number;
    schedule_type: string;
    is_run_schedule: boolean;
    meal_start_time: Date;
    meal_end_time: Date;
    is_nightly: boolean;
    is_active: boolean;
    total_hours: number;
    day_id: number;
    start_tolerance: number;
    end_tolerance: number;
    work_day_id: number;
    has_break_time: boolean;
    break_time: number;
    average_work_time: number;
    sevent_day_amount: number;
    is_director: boolean;
    created_at: Date;
    updated_at: Date;
    enterprise_branch_id: number;
    is_twelve: boolean;
    show_meal_time: boolean;
}



export interface PayloadReadingAsistance {
    employee_number: string,
    schedule_id?:number,
    cause: string,
    latitude: string,
    longitude: string
}


export interface CombinedResponse {
    success: boolean;            // Campo común
    datas?: DataLatitud;        // Datos opcionales
    error?: string;             // Error opcional
    message?: string;           // Mensaje opcional
  }

export interface DataLatitud {
    cause: string;
    concept_id: null;
    created_at: Date;
    date: Date;
    delay: boolean;
    employee_id: number;
    id: number;
    latitude: string;
    longitude: string;
    period: null;
    photo_content_type: null;
    photo_file_name: null;
    photo_file_size: null;
    photo_updated_at: null;
    registration_time: Date;
    schedule_day_id: number;
    updated_at: Date;
    user_id: number;
    virdi_terminal_id: null;
}


export interface ResponseEmployee {
    data:    DatumEmplotee[];
    message: string;
    success: boolean;
}

export interface DatumEmplotee {
    employee_number: string;
    fullname:        string;
    id:              number;
    photo:           string;
}
