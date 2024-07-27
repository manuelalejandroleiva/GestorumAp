import { Dimensions, StyleSheet, Text, TouchableOpacity, View, Animated, Modal } from 'react-native'
import React, { useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import Pipe from '@/src/Icons/Pipe'
import ArrowDown from '@/src/Icons/ArrowDown'

import { CustomButton as Buttons } from '@/src/components/Common/Button'
import { colorpallet } from '@/src/color/color'




const IncidenciasPrincipal = () => {

    const [visible, setVisible] = useState<boolean>(false)

   
    


    return (
        <SecondaryLayout text='Incidencias' inputText >
            <View style={tw`flex items-center justify-around`}>
                <TouchableOpacity style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg  mt-4`} onPress={() => setVisible(true)}>
                    <View style={tw`flex items-start justify-start px-4 `}>
                        <Pipe color="#B9B9B9" /></View>
                    <View style={tw`flex w-[250px] `}>
                        <Text style={tw`text-lg text-[#585858]`}>Proceso</Text>
                    </View>
                    <View style={tw`flex items-center justify-end pt-2 px-4 `}>
                        <ArrowDown />

                    </View>
                </TouchableOpacity>


                <TouchableOpacity style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-2`}>

                    <View style={tw`flex items-start justify-start px-4 `}>
                        <Pipe color="#B9B9B9" /></View>
                    <View style={tw`flex w-[250px] `}>
                        <Text style={tw`text-lg text-[#585858]`}>Centro de costos</Text>
                    </View>


                    <View style={tw`flex items-center justify-end pt-2 px-4 `}>
                        <ArrowDown />

                    </View>

                </TouchableOpacity>

                <TouchableOpacity style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg  mt-2`}>

                    <View style={tw`flex items-start justify-start px-4 `}>
                        <Pipe color="#B9B9B9" /></View>
                    <View style={tw`flex w-[250px] `}>
                        <Text style={tw`text-lg text-[#585858]`}>Periodo</Text>
                    </View>


                    <View style={tw`flex items-center justify-end pt-2 px-4 `}>
                        <ArrowDown />

                    </View>
                </TouchableOpacity>


                <Buttons
                    color={colorpallet.green}
                    type='button'
                    text='Consultar'
                    style={tw`w-[350px] pt-4`}
                />

                

            </View>




        </SecondaryLayout>

    )
}

export default IncidenciasPrincipal

const styles = StyleSheet.create({})