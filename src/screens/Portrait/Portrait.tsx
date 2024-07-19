import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { Avatar } from 'react-native-elements'
import { colorpallet } from '@/src/color/color'
import { ArrowFront } from '@/src/Icons/ButtonArrowFront'
import PieChart from 'react-native-pie-chart'

const Portrait = () => {

    const widthAndHeight = 225
    const series = [{ value: 1, label: 'A' },
    { value: 1, label: 'B' },
    { value: 4, label: 'C' },
    { value: 8, label: 'D' },]
    const sliceColor = ['#5CFE0B', '#7B3153', '#D49433', '#B132A9']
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
                            containerStyle={[tw`w-[114px] h-[114px] bottom-8 `, { zIndex: 15 }]}
                            source={require('@/assets/img/profilePicture.png')}

                        />
                        <View style={tw`flex w-full items-center justify-around  mb-4`}>
                            <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg`}>Bienvenido {'\n'} ALEPONCE</Text>
                        </View>


                    </View>
                    <View style={tw`flex w-[346px] flex-row items-center justify-around h-[60px] bg-[${colorpallet.textprimary}] rounded-lg mt-4 shadow-md`}>
                        <Text style={tw`text-base font-semibold text-white`}> REGISTRAR ASISTENCIA</Text>
                        <ArrowFront color='#5A646E' />

                    </View>


                    <View style={tw`flex w-[346px]  items-center justify-around h-[364px] bg-[${colorpallet.graphcolor}] rounded-lg mt-4 shadow-md`}>
                        <PieChart
                            widthAndHeight={widthAndHeight}
                            series={series.map(item => item.value)}
                            
                            sliceColor={sliceColor}
                            

                            coverRadius={0.50}
                            coverFill={colorpallet.graphcolor}
                        />

                        <View style={tw`flex w-full flex-row ml-2 items-center justify-between`}>
                            <View style={tw`flex items-start justify-around w-[290px] mx-2`}>
                            {leyend.map((s, index) => (
                                <View key={index} style={tw`flex flex-row  items-center justify-around`}>
                                    {/* Grupo de elementos */}
                                    <View style={tw`flex flex-row mx-2 ${index.toString()==='2'?`right-1`:``} `}>
                                        <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                        <Text style={tw`text-white font-semibold `}>{s.name}</Text>
                                        
                                    </View>
                                    
                                    <View style={tw`flex flex-row mx-2  `}>
                                        
                                        <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                        <Text style={tw`text-white font-semibold `}>{s.name}</Text>
                                        
                                    </View>
                                    <View style={tw`flex flex-row mx-2 ${index.toString()==='2'?`pl-1`:``} `}>
                                        
                                        <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                        <Text style={tw`text-white font-semibold `}>{s.name}</Text>
                                        
                                    </View>

                                </View>
                                
                            ))}

                            </View>
                            <TouchableOpacity style={tw`flex items-end justify-between mt-8 mr-4 pt-4`}>
                            <ArrowFront background={colorpallet.textprimary} color={colorpallet.graphcolor}/>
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