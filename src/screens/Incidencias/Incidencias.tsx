import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { PieChart } from 'react-native-gifted-charts'
import { tw } from '@/lib'
import { colorpallet } from '@/src/color/color'

const Incidencias = () => {

    const [leyend, setLeyend] = useState([
        {
            color: '#B132A9',
            name: '  Vacaciones'
        },
        {
            color: '#D49433',
            name: '  Asistencias'
        },
        {
            color: '#7B3153',
            name: '  Retardos'
        },
        {
            color: '#5CFE0B',
            name: '  Descansos'
        },

    ])
    const pieData = [
        { value: 8, color: '#B132A9', text: '8' },
        { value: 1, color: '#5CFE0B', text: '1' },
        { value: 1, color: '#7B3153', text: '1' },
        { value: 4, color: '#D49433', text: '4' },
    ];
    return (
        <SecondaryLayout text='INCIDENCIAS'  drop={true} >
            <View style={tw`flex w-[346px]  items-center justify-around h-[300px] bg-[${colorpallet.graphcolor}] rounded-lg mt-4 shadow-md`}>
                <Text style={tw`uppercase text-lg text-white font-semibold`} >SENDERO</Text>
                <PieChart
                    donut

                    showText
                    textColor="white"
                    radius={80}
                    textSize={20}
                    focusOnPress
                    showValuesAsLabels

                    textBackgroundRadius={15}
                    data={pieData}
                />

                <View style={tw`flex w-full flex-row ml-2 items-center justify-around`}>
                    <View style={tw`flex items-center justify-around w-[290px] mx-2`}>
                        {leyend.map((s, index) => (
                            <View key={index} style={tw`flex flex-row  items-center justify-around`}>
                                {/* Grupo de elementos */}
                                <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `right-3` : ``} `}>
                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                </View>

                                <View style={tw`flex flex-row mx-2  ${index.toString() === '2' ? `right-2` : ``} `}>

                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                </View>
                                <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `right-2` : ``} `}>

                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                </View>

                            </View>

                        ))}

                    </View>


                </View>


            </View>

            <View style={tw`flex w-[346px]  items-center justify-center h-[300px] bg-[${colorpallet.graphcolor}] rounded-lg bottom-16   shadow-md`}>
                <Text style={tw`uppercase text-lg text-white font-semibold`} >EL REFUGIO</Text>
                <PieChart
                    donut

                    showText
                    textColor="white"
                    radius={80}
                    textSize={20}
                    focusOnPress
                    showValuesAsLabels

                    textBackgroundRadius={15}
                    data={pieData}
                />

                <View style={tw`flex w-full flex-row ml-2 items-center justify-around`}>
                    <View style={tw`flex items-center justify-around w-[290px] mx-2`}>
                        {leyend.map((s, index) => (
                            <View key={index} style={tw`flex flex-row  items-center justify-around`}>
                                {/* Grupo de elementos */}
                                <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `right-3` : ``} `}>
                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                </View>

                                <View style={tw`flex flex-row mx-2  ${index.toString() === '2' ? `right-2` : ``} `}>

                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                </View>
                                <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `right-2` : ``} `}>

                                    <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                    <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                </View>

                            </View>

                        ))}

                    </View>


                </View>


            </View>
        </SecondaryLayout>
    )
}

export default Incidencias

const styles = StyleSheet.create({})