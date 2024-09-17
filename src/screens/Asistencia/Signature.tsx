import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { Pencil } from '@/src/Icons/Pencil';
import Signature, { SignatureViewRef } from 'react-native-signature-canvas';
import * as FileSystem from 'expo-file-system';
import DestroyRed from '@/src/Icons/DestroyRed';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { RootState } from '@/src/Store';
import TokenService from "@/src/Services/token.service"
import FirmaServiceAction from "@/src/Services/FirmaActions.service"
import { encode, decode as base64Decode } from 'base-64';

import { PayloadSignature } from '@/src/interfaces/EnrolleEmployeeInterface';
import { navigates } from '@/RootNavigation';
import { setScanneds } from '@/src/Store/access.store';
import { useRoute } from '@react-navigation/native';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useToast } from 'react-native-toast-notifications';







const Signatures = () => {
  const ref = useRef<SignatureViewRef>(null);
  const [state, setState] = useState<boolean>(false)
  const data = useAppSelector((state: RootState) => state.facialSlice);
  const [elementsign, setelementASign] = useState<any>([])

  const dispatch = useAppDispatch()
  const route = useRoute()
  //@ts-ignore
  const { read } = route.params;

  const toast = useToast()
  const { height } = useWindowDimensions();
  const [dynamicHeight, setDinamicHeight] = useState<number>(height * 0.3);

  // Calcula la altura deseada en base a la altura del dispositivo




  async function fetchImageAsBase64(url?: string): Promise<string | null> {
    try {
      // Descargar la imagen
      const response = await fetch(url ? url : ``);
  
      if (!response.ok) {
        
        showToast('Error al obtener la imagen', 'error'); // Show a toast message for the error
        return null; // Return null if there's an error fetching the image
      }
  
      // Obtener el tipo de contenido
      const contentType = response.headers.get('Content-Type') || 'image/jpeg';
  
      // Leer la imagen como un blob
      const blob = await response.blob();
      const reader = new FileReader();
  
      return new Promise<string | null>((resolve, reject) => {
        reader.onloadend = () => {
          const base64Image = reader.result as string;
          // Asegurarse de que el tipo MIME en la cadena base64 es el correcto
          resolve(base64Image.replace(/^data:application\/octet-stream/, `data:${contentType}`));
        };
        reader.onerror = (error) => {
          
          showToast('Error al procesar la imagen', 'error'); // Show a toast message for the error
          resolve(null); // Resolve with null in case of a FileReader error
        };
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      
      showToast('Error en la solicitud de imagen', 'error'); // Show a toast message for the error
      return null; // Return null if there's a general error
    }
  }

  async function convertLocalImageToBase64(fileUri: string): Promise<string | null> {
    try {
      // Leer el archivo como un string base64
      const base64String = await FileSystem.readAsStringAsync(fileUri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Puedes ajustar el tipo MIME según el tipo de imagen
      const mimeType = 'image/jpeg'; // O 'image/png', etc.
      const base64Image = `data:${mimeType};base64,${base64String}`;

      return base64Image; // Devolver la cadena base64
    } catch (error) {
      console.error('Error al convertir la imagen a base64:', error);
      return null; // Devolver null en caso de error
    }
  }




  // Handle the base64 signature data
  const handleOK = async (base64Signature?: string) => {
    // setSignature(base64Signature);
    try {
      setState(true)
      const token = await TokenService.getFullToken()
      const base64 = !read ?
        await fetchImageAsBase64(`${process.env.API_PROTOCOL}` + data.picture) :
        await convertLocalImageToBase64(data.picture as string)
      const payloadSignature: PayloadSignature = {
        sign: base64Signature ? base64Signature : ``,
        id: data.idEmployee ? +data.idEmployee : 0,
        key: encode(`http://` + base64Decode(token?.connect as string) + `/`),
        avatar: base64 as string
      }
      const request = (await FirmaServiceAction.postSignature(payloadSignature)).data
      if (request.success) {

        ref.current?.clearSignature();
        setState(false)
        showToast(`${request.payload}`,'normal')
        navigates('Enrolar empleados', {
          routes: true, read: true
        })

      } else {
        setState(false)
        showToast("Hubo un error a la hora de enrolar", "error")

      }


    } catch (error) {
      showToast("Tanto la firma como la foto es obligatoria", "error")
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




  const handleClear = () => {
    ref.current?.clearSignature();
    setelementASign([{}, {}])
  };



  const handleSavePress = () => {
    
    try {
      if (!data.picture?.includes("no-image") ) {
        if (ref.current) {
          ref.current.readSignature();
        }
      } else {
        showToast('No hay imagen de usuario', "success")
      }

    } catch (error) {
      showToast('Revise la foto del usuario es obligatoria', "error")

    }



  };

  const getImageSource = () => {
    if (data.picture && !data.picture?.includes('gestorumael')) {
      return data.picture
    } else {
      return `https://${data.picture}`
    }
  };





  return (
    <SecondaryLayout text='ASISTENCIA DE EMPLEADOS'>
    {!state? <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow `}>
      <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-between mt-4`}>
        <View style={tw`flex items-center justify-center top-4`}>
          <Avatar
            size={20}
            rounded
            containerStyle={[tw`w-[114px] h-[114px]`, { zIndex: 15 }]}
            source={{ uri: getImageSource() }}
          />
        </View>
  
        <TouchableOpacity style={[tw`flex w-full items-center justify-end bottom-4 left-8`, { zIndex: 18 }]}
          onPress={() => {
            dispatch(setScanneds({ scanned: true }));
            navigates('code', { start: "Facial", read: undefined })
          }}>
          <Pencil />
        </TouchableOpacity>
  
        <View style={tw`flex flex-row items-center justify-around mb-4`}>
          <Text style={tw`font-bold text-lg uppercase mx-1`}>{data.name}</Text>
        </View>
      </View>
      
      <View style={[tw`flex w-[346px] h-[${Math.round(dynamicHeight)}px] max-h-[${Math.round(dynamicHeight)}px] bg-white rounded-lg shadow-lg items-start justify-start mt-4 px-2`, { zIndex: 1 }]}>
        <Text style={tw`text-[#B9B9B9] text-lg`}>Ingresar firma dentro del recuadro</Text>
        <Signature
          ref={ref}
          onOK={(s) => handleOK(s)}
          onEmpty={() => {
            showToast('La firma es obligatoria por favor insertela', "success")
          }}
          descriptionText="Firme dentro del cuadro"
          webStyle={`.m-signature-pad--footer {display: none; }`}
          imageType="image/png"
          style={{ zIndex: 10 }}
        />
        <TouchableOpacity style={[tw`flex w-full items-end justify-end`, { zIndex: 18 }]} onPress={handleClear}>
          <DestroyRed color="#FF5B57" />
        </TouchableOpacity>
  
        <View style={tw`flex w-full items-center justify-around`}>
          <Text style={tw`text-black font-bold text-lg`}>Firme dentro del cuadro</Text>
        </View>
      </View>
  
      <Buttons
        color={colorpallet.green}
        type='button'
        text='Guardar'
        style={tw`w-[346px] pt-4`}
        onPress={handleSavePress}
      />
    </ScrollView>:<View style={[tw`absolute inset-0 flex items-center justify-center`, { zIndex: 20 }]}>
    <Avatar
      size={15}
      rounded
      containerStyle={[tw`w-[150px] h-[150px]`, { zIndex: 25 }]}
      source={require('@/assets/img/clockgestorum.gif')}
    />
  </View>}
  
    
  </SecondaryLayout>
  );
};

export default Signatures;

const styles = StyleSheet.create({});
