import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { createRef, useRef } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { Avatar } from 'react-native-elements'
import { Pencil } from '@/src/Icons/Pencil'
import Signature, { SignatureViewRef } from 'react-native-signature-canvas';
import * as FileSystem from "expo-file-system";
import DestroyRed from '@/src/Icons/DestroyRed'
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import { colorpallet } from '@/src/color/color'


const Signatures = () => {
    const ref = useRef<SignatureViewRef>(null);

    const handleOK = (signature: any) => {

        const path = FileSystem.cacheDirectory + "sign.png";


        FileSystem.writeAsStringAsync(
            path,
            signature.replace("data:image/png;base64,", ""),

            { encoding: FileSystem.EncodingType.Base64 }
        )
            //@ts-ignore
            .then(() => FileSystem.getInfoAsync(path))
            .then(console.log)
            .catch(console.error);

    };

    // Called after ref.current.readSignature() reads an empty string
    const handleEmpty = () => {
        ref.current?.readSignature()
    };

    // Called after ref.current.clearSignature()
    const handleClear = () => {
        ref.current?.clearSignature()
    };

    // Called after end of stroke
    const handleEnd = () => {
        console.log('Hello World')
    };

    // Called after ref.current.getData()
    const handleData = (data: any) => {
        console.log(data);
    };
    return (
        <SecondaryLayout text='ASISTENCIA DE EMPLEADOS'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg  items-center justify-between mt-4 `}>
                    <View style={tw`flex items-center justify-center top-4`}>

                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[114px]  `, { zIndex: 15 }]}
                            source={require('@/assets/img/profilePicture.png')}

                        />
                    </View>

                    <TouchableOpacity style={[tw` flex w-full items-center justify-end bottom-4 left-8 `, { zIndex: 18 }]}>
                        <Pencil />

                    </TouchableOpacity>
                    <View style={tw`flex flex-row items-center justify-around mb-4 `}>
                        <Text style={tw`font-bold text-lg uppercase mx-1 `}>padilla solís</Text>
                        <Text style={tw`font-semibold text-sm uppercase pt-1 `}>luis ernesto</Text>
                    </View>

                </View>

                <View style={tw`flex w-[346px] h-[350px] bg-white rounded-lg shadow-lg  items-start justify-start mt-4 px-2 `}>
                    <Text style={tw`text-[#B9B9B9] text-lg`}>Ingresar firma dentro del recuadro</Text>
                    <Signature
                        ref={ref}
                        onOK={(img) => handleOK(img)}
                        descriptionText="Firme dentro del cuadro"
                        webStyle={`.m-signature-pad--footer {display: none; }`}
                        imageType="image/jpeg"
                        style={{zIndex:10}}
                    />
                    <TouchableOpacity style={[tw`flex w-full items-end justify-end`,{zIndex:18}]} onPress={handleClear}>
                    <DestroyRed color="#FF5B57" />
                    </TouchableOpacity>
                    
                    <View style={tw`flex w-full items-center justify-around `}>
                    <Text style={tw`text-black font-bold text-lg`}>Firme dentro del cuadro</Text>
                    </View>
                    <View style={tw`flex w-[360px] pt-4`}>
                    
                </View>
               




                </View>
                <Buttons
                        color={colorpallet.green}
                        type='button'
                        text='Guardar'
                        style={tw`w-[346px] pt-4`}
                         />

            </View>
        </SecondaryLayout>
    )
}

export default Signatures

const styles = StyleSheet.create({})