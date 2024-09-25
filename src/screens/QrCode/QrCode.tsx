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
import { FacialData, FacialDataWrapper, PickFacialWrapper, RegistrarAttendance } from "@/src/interfaces/FacialInterface";
import EmployeeService from '@/src/Services/Employee.serviice';
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import eventBus from "@/EventBus";
import { setFacial } from "@/src/Store/facial.store";
import { colorpallet } from "@/src/color/color";
import { useToast } from "react-native-toast-notifications";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Rotate } from "@/src/Icons/rotate";



export function Qrcode() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraView | null>(null);
  const refFrontCamera2 = useRef<CameraPhoto | null>(null);
  const refFrontCamera = useRef<CameraPhoto | null>(null)
  const [detected, setDetected] = useState<boolean>(false)
  const [facecamera, setFaceCamera] = useState<boolean>(false)
  const route = useRoute();
  const toast = useToast()
  //@ts-ignore
  const { start, read } = route.params;

  const [imageArray, setImageArray] = useState<string[]>([]);
  const dispatch = useAppDispatch();
  const dataElement = useAppSelector((state: RootState) => state.accessSlice);
  const dataFacial = useAppSelector((state: RootState) => state.facialSlice);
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

  const changeCamera = () => {
    setFaceCamera(!facecamera)
  }


  const takePictures = async () => {
    if (refFrontCamera2.current) {
      try {
        // @ts-ignore
        const datas = await refFrontCamera2.current.takePictureAsync();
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
        showToast('Hubo un error a la hora de tomarse la fotografia', "success")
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



  const takeSelfie = async () => {
    if (refFrontCamera2.current) {
      try {
        const datas = await refFrontCamera2.current.takePictureAsync();
        const newImagePath = datas?.uri;
        dispatch(setFacial({
          ...dataFacial,
          picture: newImagePath
        }))
        dispatch(setScanneds({ active: false }))
        navigates('Signature', {
          read: true
        });

      } catch (error) {
        showToast('Hubo un error a la hora de tomarse la fotografia', "success")

      }

    }

  }




  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {

    navigates('Asistencia');
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  const handlefaceDetected = async ({ faces }: { faces: any[] }) => {

    if (faces.length && !read && detected) {
      const facial: FacialDataWrapper = {
        employee_id: dataFacial && dataFacial?.idEmployee,
        ...faces[0]
      };
      const response = await EmployeeService.addFaces(facial)

      dispatch(setScanneds({ active: false }));
      navigates('Registro facial');
    } else if (faces.length && read && detected) {

      const facial: PickFacialWrapper = {
        ...faces[0]
      };

      // const response = (await EmployeeService.readFaces(facial)).data

      // dispatch(setFacial({ error: response.success ? 0 : 1 }))
      dispatch(setScanneds({ active: false }));
      navigates('Asistencia');
    }
    setDetected(false)
  };

  

  return (
    <View style={styles.container}>
      {start == 'QR' ? (
        <View style={tw`flex-1 items-center justify-center`}>
          <CameraView
            ref={cameraref}
            onBarcodeScanned={dataElement.scanned ? handleBarCodeScanned : undefined}
            barcodeScannerSettings={dataElement.scanned ? { barcodeTypes: ["qr"] } : undefined}
            facing={CameraType.back}
            style={StyleSheet.absoluteFillObject}
          />

          {!read ? <TouchableOpacity
            style={[tw`flex-1 w-full items-center justify-end bottom-2`, { zIndex: 18 }]}
            onPress={takePictures}
          >
            <Plus color="gray" width="60" height="60" />
          </TouchableOpacity> : null}
        </View>
      ) : start == 'Facial' ?
        dataElement.active ?
          <><CameraPhoto
            ref={refFrontCamera}
            style={[tw`w-full h-[70%] bg-black `, { aspectRatio: 2 / 3 }]}
            type={CameraType.front}
            onFacesDetected={handlefaceDetected}
            faceDetectorSettings={{
              mode: FaceDetector.FaceDetectorMode.accurate,
              detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
              runClassifications: FaceDetector.FaceDetectorClassifications.all,
              minDetectionInterval: 5000, // 5 segundos en milisegundos
              tracking: true,
            }} /><View style={tw`flex w-full flex-row items-center justify-around pt-8 `}>
              <Buttons
                color={colorpallet.blue}
                type='square'
                text='Capturar'
                style={tw`w-[150px]`}
                onPress={() => setDetected(true)} />
              <Buttons
                color={colorpallet.graphcolor}
                type='square'
                text='Cancelar'

                style={tw`w-[150px]`}
                onPress={() => {
                  dispatch(setScanneds({ active: false }))
                  refFrontCamera2.current = null;
                  navigates('Inicio')
                }} />
            </View></>
          : null : start == 'Enrolar' || start ? <><CameraPhoto
            ref={refFrontCamera2}
            style={[tw`w-full h-[70%] bg-black `, { aspectRatio: 2 / 3 }]}
            type={!facecamera ? CameraType.back : CameraType.front}

          />
            <View style={tw`flex  w-full items-end justify-between pt-4`}>
              <TouchableOpacity
                style={[tw`flex  flex-row w-full  items-center justify-end bottom-2 `, { zIndex: 18 }]}
                onPress={() => changeCamera()}
              >
                <Rotate color={colorpallet.redRoll} />
                <Text style={tw`text-center text-lg`}>Cambiar Camara  </Text>
              </TouchableOpacity>


            </View>
            <View style={tw`flex w-full flex-row items-center justify-around pt-8 `}>
              <Buttons
                color={colorpallet.blue}
                type='square'
                text='Capturar'
                style={tw`w-[150px]`}
                onPress={() => start === 'Enrolar' ? takeSelfie() : start ? takePictures() : null} />


              <Buttons
                color={colorpallet.graphcolor}
                type='square'
                text='Cancelar'
                style={tw`w-[150px]`}
                onPress={() => {
                  dispatch(setScanneds({ active: false }))
                  dispatch(setFacial({
                    ...dataFacial,

                  }))
                  navigates(start === 'Enrolar' ? 'Signature' : start ? 'DFotografias' : '', {
                    read: true
                  });
                }} />
            </View>

          </>




          : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },
  camera: {
    width: '100%', // O ajusta el ancho según sea necesario
    height: '70%',
    aspectRatio: 1, // Mantiene la proporción 1:1, ajusta si es necesario
    backgroundColor: 'black', // Añade un color de fondo para que se vea mejor
  },
  buttonContainer: {
    flex: 0.1,
    height: 450,

    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    flex: 0.3,
    alignSelf: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,

  },
  text: {
    fontSize: 18,
    color: '#000',
  },
});