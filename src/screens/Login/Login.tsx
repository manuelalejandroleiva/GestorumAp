import { KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { tw } from '@/lib'

import { TouchableOpacity } from 'react-native-gesture-handler'
import PrincipalLayout from '@/src/layouts/PrincipalLayout'
import TextInput from '@/src/components/Common/TextInput'
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import { EmailIcon } from '@/src/Icons/email'
import { Eyeclose } from '@/src/Icons/eyeclose'
import { Icon } from 'react-native-elements'
import { navigates } from '@/RootNavigation'


export const Login = () => {

  const [isSecureEntry, setisSecureEntry] = useState(true);
  return (
    <PrincipalLayout text='INICIA SESIÓN PARA ACCEDER A TU CUENTA'>
      <SafeAreaView style={tw`flex w-full items-center justify-between bg-white rounded-xl h-full pt-4`}>
        <View style={[tw`flex w-[335px] h-[49px] items-center justify-start ml-4  mt-8 `, { zIndex: 0 }]}>
          <TextInput
            label='Correo electrónico'
            type='email'
            rightIcon={<EmailIcon color='#474A56' />}
            style={tw`rounded border-2 `}
            placeholder="Ingresa tu correo electrónico"

          />
          <TextInput type="email" label={'Contraseña'}
            placeholder='Ingresa tu contraseña'

            rightIcon={
              <TouchableOpacity>
                <Icon
                  // @ts-ignore
                  name={isSecureEntry ? "eye-slash" : "eye"}
                  size={20}
                  type="font-awesome"
                  color="#9CA3AF"
                  onPress={() => {
                    setisSecureEntry((prev) => !prev);
                  }}
                />
              </TouchableOpacity>
            } secureTextEntry={isSecureEntry} />

          <View style={tw`flex w-full items-center justify-between pt-4 `}>
            <Buttons
              type='button'
              text='INICIAR SESIÓN'
              onPress={() => navigates('Incidencias')} />


          </View>


        </View>




      </SafeAreaView>

    </PrincipalLayout>

  )
}




const styles = StyleSheet.create({})