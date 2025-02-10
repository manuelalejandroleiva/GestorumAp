


export interface FacialData {
    BOTTOM_MOUTH:            BottomMouth;
    LEFT_CHEEK:              BottomMouth;
    LEFT_EAR:                BottomMouth;
    LEFT_EYE:                BottomMouth;
    LEFT_MOUTH:              BottomMouth;
    NOSE_BASE:               BottomMouth;
    RIGHT_CHEEK:             BottomMouth;
    RIGHT_EAR:               BottomMouth;
    RIGHT_EYE:               BottomMouth;
    RIGHT_MOUTH:             BottomMouth;
    leftEyeOpenProbability:  number;
    rightEyeOpenProbability: number;
    rollAngle:               number;
    smilingProbability:      number;
    yawAngle:                number;
}

export interface BottomMouth {
    x: number;
    y: number;
}


export interface FacialDataWrapper {
    employee_id: number;
    facials: FacialData[];
}



export interface FacialDataElement{
    id:number,
    fullname:string,
    employee_number:string
    photo:string,
}
export interface FacialReadData{
    success:boolean,
    data:FacialDataElement | null
}





export type PickFacialWrapper = Pick<FacialDataWrapper, 'facials'>;

export interface MessagePost {
    message: string,
    success: boolean
}


export interface RegistrarAttendance{
    employee_number:string,
    cause:string,
    latitude:string,
    longitude:string,
    registration_time:Date
}


interface Location{
    lat:number
    lng:number
}

export interface LocationInterfaces{
    location:Location,
    accuracy:number

}



export interface ResponseIdentification {
    payload: Payload;
    success: boolean;
}

export interface Payload {
    message: string;
}
