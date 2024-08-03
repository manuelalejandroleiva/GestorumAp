import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useRef, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { Pencil } from '@/src/Icons/Pencil';
import Signature, { SignatureViewRef } from 'react-native-signature-canvas';
import * as FileSystem from 'expo-file-system';
import DestroyRed from '@/src/Icons/DestroyRed';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';

const Signatures = () => {
  const ref = useRef<SignatureViewRef>(null);
  const [signature, setSignature] = useState<string | null>(null);

  // Handle the base64 signature data
  const handleOK = async (base64Signature: string) => {
    setSignature(base64Signature);
    console.log('Base64 Signature:', base64Signature);

    // Example: Save to file system
    const path = FileSystem.cacheDirectory + 'sign.png';
    try {
      await FileSystem.writeAsStringAsync(path, base64Signature, { encoding: FileSystem.EncodingType.Base64 });
      console.log('Signature saved to:', path);
    } catch (error) {
      console.log('Error saving signature:', error);
    }
  };

  const handleEmpty = () => {
    if (!signature) {
      console.log('Signature is empty');
    } else {
      console.log('Signature is available');
    }
  };

  const handleClear = () => {
    ref.current?.clearSignature();
  };

  const handleSavePress = () => {
    if (ref.current) {
      ref.current.readSignature();
    }
  };

  return (
    <SecondaryLayout text='ASISTENCIA DE EMPLEADOS'>
      <View style={tw`flex w-full items-center justify-around`}>
        <View style={tw`flex w-[346px] bg-white rounded-lg shadow-lg items-center justify-between mt-4`}>
          <View style={tw`flex items-center justify-center top-4`}>
            <Avatar
              size={20}
              rounded
              containerStyle={[tw`w-[114px] h-[114px]`, { zIndex: 15 }]}
              source={require('@/assets/img/profilePicture.png')}
            />
          </View>

          <TouchableOpacity style={[tw`flex w-full items-center justify-end bottom-4 left-8`, { zIndex: 18 }]}>
            <Pencil />
          </TouchableOpacity>

          <View style={tw`flex flex-row items-center justify-around mb-4`}>
            <Text style={tw`font-bold text-lg uppercase mx-1`}>padilla solís</Text>
            <Text style={tw`font-semibold text-sm uppercase pt-1`}>luis ernesto</Text>
          </View>
        </View>

        <View style={tw`flex w-[346px] min-h-[320px] bg-white rounded-lg shadow-lg items-start justify-start mt-4 px-2`}>
          <Text style={tw`text-[#B9B9B9] text-lg`}>Ingresar firma dentro del recuadro</Text>
          <Signature
            ref={ref}
            onOK={(s) => handleOK(s)}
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
      </View>
    </SecondaryLayout>
  );
};

export default Signatures;

const styles = StyleSheet.create({});