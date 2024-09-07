


export interface FacialCoordinates {
    y: number;
    x: number;
}

export interface FacialData {
    employee_id: number;
    smilingProbability: number;
    LEFT_EYE: FacialCoordinates;
    RIGHT_EYE: FacialCoordinates;
    LEFT_CHEEK: FacialCoordinates;
    RIGHT_CHEEK: FacialCoordinates;
    NOSE_BASE: FacialCoordinates;
    LEFT_MOUTH: FacialCoordinates;
    RIGHT_MOUTH: FacialCoordinates;
    BOTTOM_MOUTH: FacialCoordinates;
    LEFT_EAR: FacialCoordinates;
    RIGHT_EAR: FacialCoordinates;
    leftEyeOpenProbability: number;
    rightEyeOpenProbability: number;
    yawAngle: number;
    rollAngle: number;
    bounds: {
        size: {
            width: number;
            height: number;
        };
        origin: {
            y: number;
            x: number;
        };
    };
    faceID: number;
}

export interface FacialDataWrapper {
    employee_id: number;
    data: FacialData;
}


export type PickFacialWrapper = Pick<FacialDataWrapper, 'data'>;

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