import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View, Keyboard, TouchableOpacity } from 'react-native';
import { tw } from '@/lib'; // Ensure this works correctly

import PrincipalLayout from '@/src/layouts/PrincipalLayout';
import TextInput from '@/src/components/Common/TextInput'; // Ensure this is a valid React Native component
import { CustomButton as Buttons } from '@/src/components/Common/Button'; // Ensure this is a valid React Native component
import { EmailIcon } from '@/src/Icons/email';
import { Icon } from 'react-native-elements';
import { navigates } from '@/RootNavigation';
import { useFieldControl } from '@/lib/Forms';
import { AuthInput, User } from '@/src/interfaces/AuthInterfaces';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import AuthService from '@/src/Services/Auth.service';
import TokenService from '@/src/Services/token.service';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setUser } from '@/src/Store/user.store';
import SweetAlert from 'react-bootstrap-sweetalert'; // Ensure this is a valid React Native component
import { useToast } from 'react-native-toast-notifications';
import { colorpallet } from '@/src/color/color';
import axios from 'axios';


export const Login = () => {
  const [isSecureEntry, setIsSecureEntry] = useState(true);
  const dispatch = useAppDispatch();
  const toast = useToast()
  const userData = {
    email: useFieldControl<string>("eacosta@gestorumrh.com", []),
    password: useFieldControl<string>("1,<mJVE1=n2", []),
    error: useFieldControl<boolean>(false, [])
  };


  const getUser = useCallback(async () => {
    const token = await TokenService.getFullToken();
    token?.token ? (dispatch(setUser(token.user as User)), navigates('Inicio')) : navigates('Login');
  }, []);

  useEffect(() => {
    getUser();
  }, [getUser]);

  const loginFunction = async () => {
    const userPayload: AuthInput = {
      user: {
        email: userData.email.value,
        password: userData.password.value
      }
    };

    try {
      const response = await AuthService.login(userPayload);
      // Check if the response is not null
      if (response && response.data) {
        const executeQuery = response.data;
        const token = await TokenService.getFullToken()
        if (token) {
          await TokenService.setToken({
            token: executeQuery.data.token as string || token.token,
            connect: executeQuery.data.user.connect as string || token.connect,
            user: executeQuery.data.user || token.user
          });

        } else {
          await TokenService.setToken({
            token: executeQuery.data.token as string,
            connect: executeQuery.data.user.connect as string,
            user: executeQuery.data.user
          });
        }
        dispatch(setUser(executeQuery.data.user));
        Keyboard.dismiss();
        navigates('Inicio');
      } else {
        // Handle case where response is null
        showToast("Usuario o password incorrecto", "danger");
      }
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 502) {
          showToast("No existe conexión a internet", "danger");
        } else if (error.response?.status === 401) {
          showToast("Credenciales inválidas", "danger");
        }
      } else {
        console.error('Unexpected error:', error);
        showToast("Ocurrió un error inesperado", "danger");
      }
    }
  };
  const showToast = (msg: string, type: string) => {
    toast.show(msg, {
      placement: "bottom",
      type: type,
      duration: 3000,
      successColor: colorpallet.red,
      successIcon: <FontAwesome name="check" size={18} color={"white"} />,
    });
  };





  return (
    <PrincipalLayout text='INICIA SESIÓN PARA ACCEDER A TU CUENTA'>
      <SafeAreaView style={tw`flex w-full items-center justify-between bg-white rounded-xl h-full pt-4`}>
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
            label='Contraseña'
            placeholder='Ingresa tu contraseña'
            rightIcon={
              <TouchableOpacity>
                <Icon
                  name={isSecureEntry ? "eye-slash" : "eye"}
                  size={20}
                  type="font-awesome"
                  color="#9CA3AF"
                  onPress={() => setIsSecureEntry((prev) => !prev)}
                />
              </TouchableOpacity>
            }
            secureTextEntry={isSecureEntry}
            value={userData.password.value}
            onChangeText={(s) => userData.password.handleInputValue(s)}
          />

          {/* <TouchableOpacity style={tw`flex w-screen items-start justify-start  px-8`} onPress={() => navigates('Working', {
            start: 'Login'
          })}>
            <Text style={tw`text-[${colorpallet.red}] text-sm font-bold`}> ¿OLVIDASTE TU CONTRASEÑA?</Text>
          </TouchableOpacity> */}
          <View style={tw`flex w-full items-center justify-between pt-4`}>

            <Buttons
              type='button'
              text='INICIAR SESIÓN'
              onPress={() => loginFunction()}
            />
          </View>





        </View>
      </SafeAreaView>
    </PrincipalLayout>
  );
};

const styles = StyleSheet.create({});