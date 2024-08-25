import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import PrincipalLayout from '@/src/layouts/PrincipalLayout'
import { tw } from '@/lib'
import TextInput from '@/src/components/Common/TextInput'
import { EmailIcon } from '@/src/Icons/email'
import { useFieldControl } from '@/lib/Forms'
import { CustomButton as Buttons } from '@/src/components/Common/Button'; // Ensure this is a valid React Native component
import { Modals } from '@/src/components/Modal'
import { colorpallet } from '@/src/color/color'
import Exclamation from '@/src/Icons/Exclamation'

const Password = () => {

    const userData = {
        email: useFieldControl<string>("", []),
        confirm: useFieldControl<string>("", []),
        modal: useFieldControl<boolean>(false, []),

        error: useFieldControl<boolean>(false, [])
    };


    const sendemailfunction = async () => {

        userData.modal.handleInputValue(!userData.modal.value)

    }
    return (
        <PrincipalLayout text='RECUPERA TU CONTRASEÑA'>
            <SafeAreaView style={tw`flex-grow-1 w-full items-center  bg-white rounded-xl h-full pt-4`}>

                <View style={tw`flex w-full items-start justify-start px-10 pt-2 `}>
                    <Text style={tw`font-bold text-md `}>Ingresa el correo registrado en tu cuenta</Text>

                </View>
                <View style={[tw`flex w-[335px] h-[49px] items-center justify-start ml-4 mt-8`, { zIndex: 0 }]}>
                    <TextInput
                        label='Correo electrónico'
                        type='email'
                        rightIcon={<EmailIcon color='#474A56' />}
                        style={tw`rounded border-2`}
                        placeholder="Ingresa tu correo electrónico"
                        value={userData.email.value}
                        onChangeText={(s) => userData.email.handleInputValue(s)}
                    />

                    <TextInput
                        label='Confirma correo electrónico'
                        type='email'
                        rightIcon={<EmailIcon color='#474A56' />}
                        style={tw`rounded border-2`}
                        placeholder="Ingresa tu correo electrónico"
                        value={userData.confirm.value}
                        onChangeText={(s) => userData.confirm.handleInputValue(s)}
                    />



                    <View style={tw`flex w-full items-center justify-between pt-4`}>

                        <Buttons
                            type='button'
                            text='ENVIAR CORREO DE RECUPERACIÓN'
                            onPress={sendemailfunction}
                        />
                    </View>





                </View>
                <Modals width='335' heigt='252' stateappear={userData.modal.value}  >
                    <View style={tw`flex-1 items-center  justify-between px-8`}>
                        <View style={tw`flex items-center justify-between`}>
                            <Exclamation color='#FF5959' />
                            <Text style={tw`font-bold text-lg`}> ¡Correo enviado!</Text>
                            <View style={tw`flex w-[285px] items-center justify-around pt-2`}>
                                <Text style={tw`text-center`}>
                                    Te hemos enviado un correo, sigue las instrucciones para reestablecer tu 
                                   contraseña
                                </Text>
                            </View>




                        </View>


                        <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                            <Buttons
                                color={colorpallet.textprimary}
                                type='modal'
                                text='DE ACUERDO'
                                onPress={()=>userData.modal.handleInputValue(false)}
                                style={tw`w-[180px] `}
                            />

                        </View>

                    </View>

                </Modals>
            </SafeAreaView>
        </PrincipalLayout>
    )
}

export default Password

const styles = StyleSheet.create({})