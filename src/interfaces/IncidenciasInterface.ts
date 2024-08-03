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