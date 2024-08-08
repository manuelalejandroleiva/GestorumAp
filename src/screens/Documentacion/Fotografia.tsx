import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Button } from 'react-native';
import { Camera, CameraType, FlashMode } from 'expo-camera/legacy';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setPicture } from '@/src/Store/Picture.store';
import { RootState } from '@/src/Store';
import { colorpallet } from '@/src/color/color';
import { tw } from '@/lib';
import { navigates } from '@/RootNavigation';

const Fotografia = () => {
  const [hasCameraPermission, setHasPermission] = useState<boolean>(false);
  const [imageArray, setImageArray] = useState<string[]>([]);
  const [cameraType, setCameraType] = useState(CameraType.back);
  const [flash, setFlash] = useState(FlashMode.off);

  
  const dispatch = useAppDispatch();
  const cameraRef = useRef<Camera | null>(null);

  const checkPermissions = useCallback(async () => {
    const storedPermission = await AsyncStorage.getItem('cameraPermission');
    if (storedPermission === 'granted') {
      setHasPermission(true);
      return;
    }

    const { status } = await Camera.requestCameraPermissionsAsync();
    const permissionGranted = status === 'granted';
    await AsyncStorage.setItem('cameraPermission', permissionGranted ? 'granted' : 'denied');
    setHasPermission(permissionGranted);
  }, []);

  useEffect(() => {
    checkPermissions();
  }, [checkPermissions]);


 

  const takePictures = async () => {
    if (cameraRef.current) {
      try {
        const data = await cameraRef.current.takePictureAsync();
        const newImagePath = data.uri; // Asumiendo que data.uri contiene la ruta de la imagen

        // Actualiza el array de imágenes y despacha la acción
        setImageArray(prevImageArray => {
          const updatedArray = [...prevImageArray, newImagePath];
          dispatch(setPicture({ path: updatedArray, amount:0 }));
          return updatedArray;
        });
        navigates('DFotografias',{name:'Testing'})
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <View style={tw`flex-1`}>
      <Camera
        style={tw`flex-1`}
        type={cameraType}
        flashMode={flash}
        ref={cameraRef}
        onCameraReady={() => console.log('Camera is ready')}
      >
        <View style={tw`absolute bottom-0 left-0 right-0 items-center p-4`}>
          <Button
            title="Tomar Foto"
            onPress={takePictures}
            color={colorpallet.green} // Asegúrate de definir esto en colorpallet
          />
        </View>
      </Camera>
    </View>
  );
};

export default Fotografia;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});