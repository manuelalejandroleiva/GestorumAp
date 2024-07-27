import { Dimensions, StyleSheet, Text, TouchableOpacity, View, Animated, Modal } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import Pipe from '@/src/Icons/Pipe'
import ArrowDown from '@/src/Icons/ArrowDown'

import { CustomButton as Buttons } from '@/src/components/Common/Button'
import { colorpallet } from '@/src/color/color'




const IncidenciasPrincipal = () => {

    const [visible, setVisible] = useState<boolean>(false)
    const translateY = useRef(new Animated.Value(Dimensions.get('window').height)).current;

    useEffect(() => {
        Animated.timing(translateY, {
            toValue: 0, // Move to the top
            duration: 1000, // Duration of 1 second
            useNativeDriver: true, // Use native driver for performance
        }).start();
    }, [translateY]);





    return (
        <SecondaryLayout text='Incidencias' inputText >
            <View style={tw`flex items-center justify-around`}>
                <TouchableOpacity style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg  mt-4`} onPress={() => setVisible(!visible)}>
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
                <Animated.View  style={[tw`${visible ? `flex` : `hidden`} w-screen pt-[425px] mt-4 bg-white rounded-3 transition-all ease-out  `,

                { transform: [{ translateY }] }]}>

                </Animated.View>



            </View>




        </SecondaryLayout>

    )
}

export default IncidenciasPrincipal

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    animatedView: {
        width: 200,
        height: 100,
        backgroundColor: 'skyblue',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    text: {
        color: 'white',
        fontSize: 18,
    },
});