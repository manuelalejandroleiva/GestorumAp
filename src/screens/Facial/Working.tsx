import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import ThirdLayout from '@/src/layouts/ThirdLayout'
import { ScrollView } from 'react-native-gesture-handler'
import { tw } from '@/lib'
import { colorpallet } from '@/src/color/color'
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { navigates } from '@/RootNavigation'

const Working = () => {
    return (
        <ThirdLayout text='Registro Facial' route='Inicio' >

            <ScrollView contentContainerStyle={tw`flex-grow-1  w-full items-center justify-center`}>
                <View style={tw`flex w-full items-center justify-around`}>

                    <Text style={tw`text-2xl font-bold text-[${colorpallet.green}] `}> PROXIMAMENTE</Text>
                </View>
                <View style={tw`flex w-full items-center justify-around pt-4`}>
                    <Image source={require('@/assets/img/loading.png')} />

                </View>
                <View style={tw`flex w-[340px] items-center justify-between pt-4`}>
                    <Text style={tw`text-lg font-bold leading-tight px-2 my-2`} numberOfLines={6}>
                        Estamos trabajando en una nueva versión de nuestra app con la innovadora implementación de registro de asistencias por reconocimiento facial. </Text>
                </View>
                <View style={tw`flex w-[360px] pt-2`}>
                    <Buttons
                        color={colorpallet.green}
                        type='button'
                        text='Aceptar'
                        
                        onPress={()=>navigates('Inicio')} />

                </View>
            </ScrollView>

        </ThirdLayout>
    )
}

export default Working

const styles = StyleSheet.create({})