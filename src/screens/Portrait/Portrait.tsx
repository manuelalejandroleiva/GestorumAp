import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { Avatar } from 'react-native-elements'
import { colorpallet } from '@/src/color/color'
import { ArrowFront } from '@/src/Icons/ButtonArrowFront'
import { PieChart } from "react-native-gifted-charts"
import { navigates } from '@/RootNavigation'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setScanneds } from '@/src/Store/access.store'
import { RootState } from '@/src/Store'


const Portrait = () => {

    const dispatch=useAppDispatch()
    const data = useAppSelector((state: RootState) => state.userSlice);

    const pieData = [
        { value: 8, color: '#B132A9', text: '8' },
        { value: 1, color: '#5CFE0B', text: '1' },
        { value: 1, color: '#7B3153', text: '1' },
        { value: 4, color: '#D49433', text: '4' },
    ];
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

    return (
        <SecondaryLayout text='INICIO'  >
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-full  items-center justify-around pt-4 `}>
                    <View style={tw`flex-grow-1 w-[346px] h-[160px] bg-white rounded-lg items-center justify-around  pt-2 shadow-lg`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[130px] bottom-8 `, { zIndex: 15 }]}
                            source={{uri:`https://${data.photo}`}}

                        />
                        <View style={tw`flex w-full items-center justify-around  mb-4`}>
                            <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg`}>Bienvenido {'\n'} {data.fullname}</Text>
                        </View>


                    </View>
                    <View style={tw`flex w-[346px] flex-row items-center justify-around h-[60px] bg-[${colorpallet.textprimary}] rounded-lg mt-4 shadow-md`}>

                        <Text style={tw`text-base font-semibold text-white`}> REGISTRAR ASISTENCIA</Text>
                        <TouchableOpacity onPress={()=>{
                            dispatch(setScanneds({scanned:true}))
                            navigates('code',{start:false})
                            
                        }} >
                            <ArrowFront color='#5A646E' />
                        </TouchableOpacity>


                    </View>


                    <View style={tw`flex w-[346px]  items-center justify-between max-h-[490px]  bg-[${colorpallet.graphcolor}] rounded-lg mt-4 pb-4 shadow-md`}>
                        <PieChart
                            donut

                            showText
                            textColor="white"
                            radius={110}
                            textSize={20}
                            focusOnPress
                            showValuesAsLabels

                            textBackgroundRadius={15}
                            data={pieData}
                        />

                        <View style={tw`flex w-full flex-row ml-2 items-center justify-between`}>
                            <View style={tw`flex items-start justify-around w-[290px] mx-2`}>
                                {leyend.map((s, index) => (
                                    <View key={index} style={tw`flex flex-row  items-center justify-around`}>
                                        {/* Grupo de elementos */}
                                        <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `right-1` : ``} `}>
                                            <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                            <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                        </View>

                                        <View style={tw`flex flex-row mx-2  `}>

                                            <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                            <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                        </View>
                                        <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `pl-1` : ``} `}>

                                            <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                            <Text style={tw`text-white font-semibold `}>{s.name}</Text>

                                        </View>

                                    </View>

                                ))}

                            </View>
                            <TouchableOpacity style={tw`flex items-end justify-between mt-8 mr-4 pt-4`} onPress={()=>navigates('Incidenciass')}>
                                <ArrowFront background={colorpallet.textprimary} color={colorpallet.graphcolor} />
                            </TouchableOpacity>


                        </View>


                    </View>




                </View>



            </View>



        </SecondaryLayout>
    )
}

export default Portrait

const styles = StyleSheet.create({})