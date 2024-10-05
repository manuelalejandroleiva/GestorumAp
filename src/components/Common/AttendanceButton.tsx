import { tw } from "@/lib";
import { colorpallet } from "@/src/color/color";
import Possitive from "@/src/Icons/Possitive";
import PossitivePlus from "@/src/Icons/Possitive+";
import { DataEmpleado } from "@/src/interfaces/QrInterface";
import moment from "moment-timezone";
import { Text, TouchableOpacity, View } from "react-native";

interface Props{
    title:string,
    time:string | null,
    onpress:()=>void,
    isRegistered:boolean,
    
}

export const AttendanceButton = ({ title, time, onpress, isRegistered }:Props) => {
    const parsedTime = moment(time, 'YYYY-MM-DD HH:mm:ss Z') ;
    const formattedTime = parsedTime.tz('America/Mexico_City').format('HH:mm:ss') ;
    

    return (
    
        <TouchableOpacity
            style={{
                ...tw`flex-grow-1 flex-row w-[155.64px] h-[55px] items-center justify-start px-4 rounded px-2 mx-2 ${isRegistered ? 'bg-yellow-500' : ''}`,
                elevation: 4,
            }}
            onPress={onpress}
        >
            {title.includes('HE') ? <PossitivePlus width='38' height='38' /> : <Possitive />}
            <View style={tw`flex items-start justify-end px-2`}>
                <Text style={tw`text-[${colorpallet.colorbutton}] font-semibold text-sm uppercase`}>{title}</Text>
                <Text style={tw`text-[${colorpallet.colorbutton}] font-semibold text-sm uppercase`}>
                    {formattedTime==='Invalid date' ? `No existe`: formattedTime}
                </Text>
            </View>
        </TouchableOpacity>
    )
};