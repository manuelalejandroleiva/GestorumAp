import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { useRoute } from '@react-navigation/native'
import Plus from '@/src/Icons/plus'
import { colorpallet } from '@/src/color/color'
import Minus from '@/src/Icons/Minus'
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import BtnPrev from '@/src/Icons/btnPrev'
import BtnGetStarted from '@/src/Icons/btnGetStarted'
import { Camera } from "expo-camera"
import { navigates } from '@/RootNavigation'

const DocumentacionFotografia = () => {
    const routes = useRoute()
    //@ts-ignore
    const { name } = routes.params

    
    
    return (
        <SecondaryLayout text='DICUMENTACIÓN DE EMPLEADOS'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-start mt-4 pb-4`}>

                    <View style={tw`flex w-full flex-row items-center justify-between mt-6`}>
                        <View style={tw`flex items-center justify-start px-4  `}>
                            <Text style={tw`text-lg `}>Documento</Text>

                        </View>
                        <View style={tw`flex items-end justify-end px-6 `}>
                            <Text style={tw`text-lg `}>Paginas</Text>

                        </View>


                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-between `}>
                        <View style={tw`flex items-center justify-start px-4  `}>
                            <Text style={tw`text-sm `}>{name && name}</Text>

                        </View>
                        <View style={tw`flex flex-row items-end justify-end px-4 `}>
                            <TouchableOpacity >

                                <Plus color="#00ACAC" />
                            </TouchableOpacity>
                            <View style={tw`flex flex-row w-[60px] px-1`}>
                                <Text style={tw`text-sm text-[${colorpallet.textprimary}]`}> 1 </Text>
                                <Text style={{ letterSpacing: 1 }}> de </Text>
                                <Text style={tw`text-sm text-[${colorpallet.textprimary}]`}> 1 </Text>
                            </View>
                            <TouchableOpacity >

                                <Minus color="#DF2929" />
                            </TouchableOpacity>

                        </View>


                    </View>
                </View>

                <TouchableOpacity style={tw`flex-grow w-[346px] h-[368px] items-center justify-center bg-white rounded-lg mt-4`} onPress={()=>navigates('Fotografias')}>

                    <Image source={require('@/assets/img/Camera.png')} />



                </TouchableOpacity>

                <View style={tw`flex flex-row items-center w-[346px] h-[80px] justify-around  pt-4 `}>
                    <TouchableOpacity >

                        <BtnPrev />
                    </TouchableOpacity>

                    <Text> 1 de 6</Text>

                    <TouchableOpacity>
                        <BtnGetStarted />
                    </TouchableOpacity>


                </View>


                <View style={tw`flex-1 items-center w-full `}>




                    <Buttons
                        type='button'
                        text='Guardar'
                        color={colorpallet.green}
                        style={tw`w-[346px] h-[42px] pt-2 `}
                    />

                </View>



            </View>



        </SecondaryLayout>
    )
}

export default DocumentacionFotografia

const styles = StyleSheet.create({})