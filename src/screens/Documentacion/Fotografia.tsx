import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { Camera, CameraType, FlashMode } from 'expo-camera/legacy';
import * as MediaLibrary from 'expo-media-library';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';
import { tw } from '@/lib';

const Fotografia = () => {
  const [hasCameraPermission, setHasPermission] = useState<boolean>(false);
  const [cameraType, setCameraType] = useState(CameraType.back);
  const [flash, setFlash] = useState(FlashMode.off);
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
        console.log(data);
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