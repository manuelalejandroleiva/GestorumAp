export interface DocumentacionId{
    employee_id:number
}



export interface Documentacion {
    success: boolean;
    data:    DatumDocumentacion[];
}

export interface DatumDocumentacion {
    id:                    number;
    employee_id:           number;
    document_structure_id: number;
    document_file_name:    null | string;
    document_content_type: null | string;
    document_file_size:    number | null;
    document_updated_at:   Date | null;
    created_at:            Date;
    updated_at:            Date;
    name:                  string;
}


export interface DocumentacionPayload{
   id:number,
   images:string[],
   key:string
}



export interface DocumentResponse {
    payload: Payload;
    success: boolean;
    error:string | string[]

}

export interface Payload {
    document: Document;
    message:  string;
    
}

export interface Document {
    created_at:            Date;
    document_content_type: string;
    document_file_name:    string;
    document_file_size:    number;
    document_structure_id: number;
    document_updated_at:   Date;
    employee_id:           number;
    id:                    number;
    name:                  string;
    updated_at:            Date;
}
