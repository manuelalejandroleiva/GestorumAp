import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView } from 'react-native'
import React from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { setScanneds } from '@/src/Store/access.store'
import { navigates } from '@/RootNavigation'
import Plus from '@/src/Icons/plus'
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { Avatar } from 'react-native-elements'
import { colorpallet } from '@/src/color/color'
import { RootState } from '@/src/Store'
import ThirdLayout from '@/src/layouts/ThirdLayout'
import { useRoute } from '@react-navigation/native'


const FacialCamera = () => {
    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.facialSlice);
    const route=useRoute()
    //@ts-ignore
    const {read,start}=route.params
    

    

    
    
    return (
        <ThirdLayout text='Identificacion Facial' route={read} start={start}>
            <ScrollView contentContainerStyle={tw`flex-grow-1  w-full items-center `}>

                <View style={tw`flex w-[323px] h-[80px] items-center justify-around flex-wrap pt-4`}>
                    <Text style={tw`font-semibold text-lg text-center mb-2 `}>Este registro nos ayudará a realizar las asistencias con su rostro.</Text>


                </View>
                {/* Content */}
                <View style={tw`flex items-center justify-center `}>


                    <Image source={require('@/assets/img/peliroja.png')} style={tw`flex w-[145px] h-[182px] rounded-full`} />


                    {/* Instructions */}

                </View>

                <View style={tw`w-full items-center justify-center  `}>

                    <Text style={tw`font-semibold text-lg text-center mb-2 `}>A continuación se abrirá su cámara, favor de seguir las siguientes indicaciones:</Text>

                </View>


                <View style={tw`w-full items-center justify-center  `}>
                    <Image source={require('@/assets/img/frontprojector.png')} />

                    <Text style={tw`font-semibold text-lg text-center mb-2 `}>Coloca tu rostro en el óvalo.</Text>

                </View>

                <View style={tw`w-full items-center justify-center `}>
                    <Image source={require('@/assets/img/no-glass.png')} />

                    <Text style={tw`font-semibold text-lg text-center mb-2 `}>Tu rostro debe estar descubierto y sin lentes.</Text>

                </View>

                <View style={tw`w-full items-center justify-center `}>
                    <Image source={require('@/assets/img/light.png')} />

                    <Text style={tw`font-semibold text-lg text-center mb-2 `}>Asegúrate de tener buena iluminación.</Text>

                </View>
                {/* Button */}
                <View style={[tw`relative inset-x-0 bottom-0 w-full items-center justify-end pt-2 `]}>
                    <Buttons
                        type='button'
                        text='Continuar'
                        color={colorpallet.green}
                        onPress={() =>{
                            dispatch(setScanneds({ active: true }));
                            navigates('code',{
                                start:start,
                                read:read
                            })
                        }}
                    />
                </View>
               
            </ScrollView>

        </ThirdLayout>
    )
}

export default FacialCamera

const styles = StyleSheet.create({
    image: {
        width: '50%',
        height: '50%',
        borderRadius: 10, // Opcional: redondear bordes si se desea
    },
});