import React, { useState, useEffect, useCallback, useRef } from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

import { Camera, Camera as CameraPhoto, CameraType } from "expo-camera/legacy";
import * as FaceDetector from "expo-face-detector";
import { navigates } from "@/RootNavigation";
import { tw } from "@/lib";
import DestroyRed from "@/src/Icons/DestroyRed";
import { useAppDispatch, useAppSelector } from "@/src/Store/hooks";
import { RootState } from "@/src/Store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setPicture } from "@/src/Store/Picture.store";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import CameraIcon from "@/src/Icons/Camera";
import Plus from "@/src/Icons/plus";
import GreenButton from "@/src/Icons/GreenButton";
import { CameraView } from "expo-camera";
import { setScanneds } from "@/src/Store/access.store";



export function Qrcode() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraView | null>(null);
  const refFrontCamera = useRef<CameraPhoto | null>(null)
  const route = useRoute();
  //@ts-ignore
  const { start } = route.params;

  const [imageArray, setImageArray] = useState<string[]>([]);
  const dispatch = useAppDispatch();
  const dataElement = useAppSelector((state: RootState) => state.accessSlice);
  const dataPicture = useAppSelector((state: RootState) => state.pictureSlice);

  const [scanned, setScanned] = useState(dataElement.scanned);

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
  useFocusEffect(
    useCallback(() => {
      // When the screen is focused, you can start or resume the camera

      return () => {
        // Cleanup logic when the screen is unfocused
        setScanned(false);
      };
    }, [])
  );


  useEffect(() => {
    checkPermissions();
  }, [checkPermissions]);


  const takePictures = async () => {
    if (cameraref.current) {
      try {
        // @ts-ignore
        const datas = await cameraref.current.takePictureAsync();
        //@ts-ignore
        const newImagePath = datas.uri;

        // Update the state with the new image path
        dispatch(setPicture({
          path: [...dataPicture.path, newImagePath],
          amount: dataPicture.path.length + 1
        }));

        // Optionally update local state if needed
        setImageArray(prevImageArray => [...prevImageArray, newImagePath]);

        navigates('DFotografias', { name: 'Testing' });
      } catch (error) {
        console.log(error);
      }
    }
  };

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    console.log('Data return scanned', data); // Updated from datas to data
    navigates('Asistencia');
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  const handlefaceDetected = ({ faces }: { faces: any[] }) => {
    if (faces.length) {
      console.log('Detected faces:', JSON.parse(JSON.stringify(faces)));
      const jsonString = JSON.stringify(faces);
      
      console.log(jsonString)
      

      // const base64Encoded = btoa(
      //   String.fromCharCode(...new Uint8Array(new TextEncoder().encode(jsonString)))
      // );
      // console.log('Is this',base64Encoded)
      dispatch(setScanneds({ active: false }))

      navigates('Registro facial')
    }
  }
  


  return (
    <View style={styles.container}>
      {start !== "Facial" ? (
        <View style={tw`flex-1 items-center justify-center`}>
          <CameraView
            ref={cameraref}
            onBarcodeScanned={dataElement.scanned ? handleBarCodeScanned : undefined}
            barcodeScannerSettings={dataElement.scanned ? { barcodeTypes: ["qr"] } : undefined}
            facing={CameraType.back}
            style={StyleSheet.absoluteFillObject}
          />

          {start ? <TouchableOpacity
            style={[tw`flex-1 w-full items-center justify-end bottom-2`, { zIndex: 18 }]}
            onPress={takePictures}
          >
            <Plus color="gray" width="60" height="60" />
          </TouchableOpacity> : null}
        </View>
      ) :
        dataElement.active ? <CameraPhoto
          ref={refFrontCamera}
          style={StyleSheet.absoluteFillObject}
          onFacesDetected={handlefaceDetected}
          faceDetectorSettings={{
            mode: FaceDetector.FaceDetectorMode.fast,
            detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
            runClassifications: FaceDetector.FaceDetectorClassifications.all,
            minDetectionInterval: 3000,
            tracking: true,
          }}
          type={CameraType.front} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },
});