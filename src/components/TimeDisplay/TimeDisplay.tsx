import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import moment from 'moment';
import tw from 'twrnc'; // Adjust according to your Tailwind setup

const TimeDisplay = ({ label, time }: any) => {
    const timeformated=moment(time).format('hh:mm A')
    if (!time) return null; // Don't render if there's no time
    return (
        <>
            <View style={tw`flex flex-row w-full justify-between `}>
                <View style={tw`flex items-start  justify-start left-8`}>

                    <Text style={tw`text-black`}>{label}</Text>
                </View>

                <View style={tw`flex items-start  justify-start right-8 `}>

                    <Text style={tw`text-black`}>{time==='Ninguna'?'Ninguna':timeformated}</Text>
                </View>




            </View>

        </>
    );
};

const AttendanceScreen = ({ registryAttendance }: any) => {

    const entries = [
        { label: 'Entrada', time: registryAttendance.registryData.value['entrance'] },
        { label: 'Regreso de Comida', time: registryAttendance.registryData.value['dinnerback'] },
        { label: 'Regreso de comer', time: registryAttendance.registryData.value['dinnertime'] },
        { label: 'Hora extra de entrada', time: registryAttendance.registryData.value['etentrance'] },
        { label: 'Hora extra de salida', time: registryAttendance.registryData.value['etexit'] },
        { label: 'Salida', time: registryAttendance.registryData.value['exit'] },
    ];

    return (
        <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow bg-white`}>
            {entries.map(({ label, time }, index) => (
                <TimeDisplay key={index} label={label} time={time} />
            ))}
        </ScrollView>
    );
};

// Assuming registryAttendance is defined and passed as a prop
export default AttendanceScreen;