import { StyleSheet, Text, View, Image } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ThirdLayout from '@/src/layouts/ThirdLayout'
import { ScrollView } from 'react-native-gesture-handler'
import { tw } from '@/lib'
import { colorpallet } from '@/src/color/color'
import TokenService from '@/src/Services/token.service'
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { navigates } from '@/RootNavigation'
import { useRoute } from '@react-navigation/native'

const Working = () => {
    const route=useRoute()
    //@ts-ignore
   const {start} =route.params
    return (
        <ThirdLayout text='Registro Facial' route={start} >

            <ScrollView contentContainerStyle={tw`flex-grow-1  w-full items-center justify-center`}>
                <View style={tw`flex w-full items-center justify-around`}>

                    <Text style={tw`text-2xl font-bold text-[${colorpallet.green}] `}> PROXIMAMENTE</Text>
                </View>
                <View style={tw`flex w-full items-center justify-around pt-4`}>
                    <Image source={require('@/assets/img/loading.png')} />

                </View>
                <View style={tw`flex w-full items-center justify-center pt-4`}>
                    <Text style={tw`text-lg font-bold leading-tight px-2 `} >
                        Estamos trabajando en una nueva versión de
                    </Text>
                    <Text style={tw`text-lg font-bold leading-tight px-2 `} > nuestra app con la innovadora</Text>
                    <Text style={tw`text-lg font-bold leading-tight px-2 `} >implementación de registro de asistencias</Text>
                    <Text style={tw`text-lg font-bold leading-tight px-2 `} >por reconocimiento facial y el cambio de contraseña.</Text>
                </View>
                <View style={tw`flex w-[360px] pt-2`}>
                    <Buttons
                        color={colorpallet.green}
                        type='button'
                        text='Aceptar'

                        onPress={() => navigates(start && start)} />

                </View>
            </ScrollView>

        </ThirdLayout>
    )
}

export default Working

const styles = StyleSheet.create({})