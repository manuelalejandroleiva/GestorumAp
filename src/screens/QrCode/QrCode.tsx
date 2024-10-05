import React, { useState, useEffect, useCallback, useRef } from "react";
import { Text, View, StyleSheet, TouchableOpacity, Platform, Dimensions } from "react-native";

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
import { BarCodeScanner } from 'expo-barcode-scanner';
import { ArrowBack } from "@/src/Icons";




export function Qrcode() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraPhoto | null>(null);
  const refFrontCamera2 = useRef<CameraPhoto | null>(null);
  const refFrontCamera = useRef<CameraPhoto | null>(null)
  const [detected, setDetected] = useState<boolean>(false)
  const [facecamera, setFaceCamera] = useState<boolean>(false)
  const route = useRoute();
  const toast = useToast()
  //@ts-ignore
  const { start, read } = route.params;
  const { height, width } = Dimensions.get('window');
  const data = useAppSelector((state: RootState) => state.RouteSlice);
  const screenRatio = height / width;
  const [imagePadding, setImagePadding] = useState(0);

  const [imageArray, setImageArray] = useState<string[]>([]);
  const dispatch = useAppDispatch();
  const dataElement = useAppSelector((state: RootState) => state.accessSlice);
  const dataFacial = useAppSelector((state: RootState) => state.facialSlice);
  const [ratio, setRatio] = useState('4:3');  // default is 4:3
  const dataPicture = useAppSelector((state: RootState) => state.pictureSlice);
  const [isRatioSet, setIsRatioSet] = useState(false);

  const [scanned, setScanned] = useState(dataElement.scanned);


  const checkPermissions = useCallback(async () => {
    const storedPermission = await AsyncStorage.getItem('cameraPermission');
    if (storedPermission === 'granted') {
      setHasPermission(true);
      return;
    }

    const { status } = await Camera.requestCameraPermissionsAsync();
    const statusBarcode = await BarCodeScanner.requestPermissionsAsync();

    const permissionGranted = status === 'granted';
    const permittionGranted = statusBarcode.status === 'granted';
    await AsyncStorage.setItem('cameraPermission', permissionGranted ? 'granted' : 'denied');
    await AsyncStorage.setItem('BarCodePermission', permittionGranted ? 'granted' : 'denied');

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


  const prepareRatio = async () => {
    let desiredRatio = '4:3';  // Start with the system default
    // This issue only affects Android
    if (Platform.OS === 'android') {
      //@ts-ignore
      const ratios = await refFrontCamera2.current.getSupportedRatiosAsync();

      // Calculate the width/height of each of the supported camera ratios
      // These width/height are measured in landscape mode
      // find the ratio that is closest to the screen ratio without going over
      let distances = {};
      let realRatios = {};
      let minDistance = null;
      for (const ratio of ratios) {
        const parts = ratio.split(':');
        const realRatio = parseInt(parts[0]) / parseInt(parts[1]);
        //@ts-ignore
        realRatios[ratio] = realRatio;
        // ratio can't be taller than screen, so we don't want an abs()
        const distance = screenRatio - realRatio;
        //@ts-ignore
        distances[ratio] = distance;
        if (minDistance == null) {
          minDistance = ratio;
        } else {
          //@ts-ignore
          if (distance >= 0 && distance < distances[minDistance]) {
            minDistance = ratio;
          }
        }
      }
      // set the best match
      //@ts-ignore
      desiredRatio = minDistance;
      //  calculate the difference between the camera width and the screen height
      //@ts-ignore
      const remainder = Math.floor(
        //@ts-ignore
        (height - realRatios[desiredRatio] * width) / 2
      );
      // set the preview padding and preview ratio
      setImagePadding(remainder);
      setRatio(desiredRatio);
      // Set a flag so we don't do this 
      // calculation each time the screen refreshes
      setIsRatioSet(true);
    }
  };



  useEffect(() => {
    checkPermissions();
  }, [checkPermissions]);

  const changeCamera = () => {
    setFaceCamera(!facecamera)
  }


  const setCameraReady = async () => {
    if (isRatioSet) {
      await prepareRatio();
    }
  };


  const takePictures = async () => {
    if (refFrontCamera2.current) {
      try {
        // @ts-ignore

        const ratios = await refFrontCamera2.current?.getSupportedRatiosAsync();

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

        showToast('Hubo un error a la hora de tomarse la fotografia', "danger")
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

        showToast('Hubo un error a la hora de tomarse la fotografia', "danger")

      }

    }

  }


  const handleGoBack = () => {
    if (data.routes.length > 0) {
      const currentRouteName = route.name;
  
      const index = data.routes.indexOf(currentRouteName);
      const previousRoute = data.routes.indexOf("Asistencia");
  
      // Check if the current route and the previous route are valid
      if (index > 0 && previousRoute > 0) {
        const getRoute = data.routes[previousRoute];
        dispatch(setScanneds({ active: false }));
        navigates(getRoute, { read: false });
      }
    }
  };




  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {

    dispatch(setScanneds({ active: false, id_employee: data }));
    // console.log(data)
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
      await EmployeeService.addFaces(facial)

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
      {start == 'QR' ? dataElement.scanned ? (
        <View style={tw`flex-1 items-center justify-center`}>
          <View style={tw`w-full items-start  justify-start pb-4 px-2 `}>
            <TouchableOpacity style={tw`flex items-center justify-center `} onPress={() =>
              handleGoBack()}>
              <ArrowBack color="black" />
            </TouchableOpacity>
          </View>
          <CameraPhoto
            ref={cameraref}
            style={tw`flex w-full h-[70%] bg-black`}
            onBarCodeScanned={handleBarCodeScanned}
            type={CameraType.back}
            barCodeScannerSettings={{
              barCodeTypes: ['qr'],
            }}
          >

          </CameraPhoto>

          {/* Contenedor para el botón "Cancelar" */}

        </View>
      ) : null : start == 'Facial' ?
        dataElement.active ?
          <><CameraPhoto
            ref={refFrontCamera}
            style={[tw`flex w-full h-[60%] bg-black `]}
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
            // // onCameraReady={setCameraReady}
            style={[tw`flex w-full h-[60%] bg-black `]}
            type={!facecamera ? CameraType.back : CameraType.front}

          />
            <View style={tw`flex  w-full items-center  justify-center `}>
              <TouchableOpacity
                style={[tw`flex  flex-row w-full  items-center justify-end pt-2  `]}
                onPress={() => changeCamera()}
              >
                <View style={[tw`flex flex-row items-center justify-center w-[190px] right-[2] h-[50px] bg-[${colorpallet.blue}] rounded-lg  `, {
                  zIndex: 18,
                  shadowColor: '#000000', // Color de la sombra

                  shadowOpacity: 0.3, // Opacidad de la sombra
                  shadowRadius: 4, // Radio de la sombra
                  elevation: 5, // Solo para Android
                }]}>
                  <Rotate color={colorpallet.gray} />
                  <Text style={tw`text-center text-lg px-2`}>Cambiar Camara  </Text>
                </View>

              </TouchableOpacity>
              <View style={tw`flex w-full flex-row items-center justify-around pt-8  `}>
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