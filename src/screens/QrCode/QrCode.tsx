import React, { useState, useEffect, useCallback, useRef } from "react";
import { Text, View, StyleSheet, TouchableOpacity, Platform, Dimensions, Image, ScrollView } from "react-native";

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
import * as Progress from 'react-native-progress';
import { CustomButton as Buttons } from '@/src/components/Common/Button'
import eventBus from "@/EventBus";
import { resetFacial, setFacial } from "@/src/Store/facial.store";
import { colorpallet } from "@/src/color/color";
import { useToast } from "react-native-toast-notifications";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Rotate } from "@/src/Icons/rotate";
import { BarCodeScanner } from 'expo-barcode-scanner';
import { ArrowBack } from "@/src/Icons";
import { Modals } from "@/src/components/Modal";
import ArrowLeft from "@/src/Icons/ArrowLeft";
import Cross from "@/src/Icons/Cross";




export function Qrcode() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraPhoto | null>(null);
  const refFrontCamera2 = useRef<CameraPhoto | null>(null);
  const refFrontCamera = useRef<CameraPhoto | null>(null)
  const [detected, setDetected] = useState<boolean>(false)
  const [facecamera, setFaceCamera] = useState<boolean>(false)
  const [dataFaces, setDataFaces] = useState([])
  const [progressBar, setProgressbar] = useState<number>(0)
  const [detecting, setDetecting] = useState(true);
  const [facesCount, setFacesCount] = useState(0);
  const [numberofTimes, setNumberofTimes] = useState<number>(5)
  const route = useRoute();
  const toast = useToast()

  const [stateManagement, setStateManagement] = useState([
    { appear: false },
    { appear: false },

  ]);
  //@ts-ignore
  const { start, read } = route.params;

  const data = useAppSelector((state: RootState) => state.RouteSlice);


  const [imageArray, setImageArray] = useState<string[]>([]);
  const dispatch = useAppDispatch();
  const dataElement = useAppSelector((state: RootState) => state.accessSlice);
  const dataFacial = useAppSelector((state: RootState) => state.facialSlice);
  const [ratio, setRatio] = useState('4:3');  // default is 4:3
  const dataPicture = useAppSelector((state: RootState) => state.pictureSlice);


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

        navigates(read, {
          read: true
        });

      } catch (error) {

        showToast('Hubo un error a la hora de tomarse la fotografia', "danger")

      }

    }

  }


  const handleGoBack = () => {
    if (data.routes.length > 0) {
      dispatch(setScanneds({ active: false }));
      navigates(read, { read: false });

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
    if (faces.length) {
      const facedetected = faces.reduce((acc, face) => {
        if (acc.length < numberofTimes) {
          acc.push(face);
        }
        return acc;
      }, []);

      // Aquí asumimos que ya hay caras en el estado y las combinamos
      //@ts-ignore
      setDataFaces(prevData => [...prevData, ...facedetected]);
      setFacesCount(prevCount => {
        const newCount = prevCount + facedetected.length;
        setProgressbar(newCount * 0.2)
        if (newCount >= numberofTimes) {
          setDetecting(false); // Detener la detección
        }
        return newCount;
      });


    }
  };






  const handleSaveFunction = () => {
    console.log(dataFaces)
  }






  const restartModal = () => {
    setDataFaces([]);
    setProgressbar(0);
    setDetecting(true);
    setFacesCount(0);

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
      ) : null : start == 'Facial' || start === 'FacialRead' ?
        dataElement.active ?
          <ScrollView
            contentContainerStyle={tw`flex-grow-1 w-full items-center justify-around`}
            showsVerticalScrollIndicator={true}
          >
            <View style={tw`flex flex-row w-full items-center justify-between pt-4 pr-8`}>
              <TouchableOpacity style={tw`flex items-start justify-start px-2`} onPress={handleGoBack}>
                <ArrowBack color="black" />
              </TouchableOpacity>
              <View style={tw`flex w-full items-center justify-center`}>
                <Text style={tw`font-semibold text-lg text-center mb-2`}>Centra tu rostro en el óvalo</Text>
              </View>
            </View>

            <View style={[tw`flex w-full items-center justify-center `, {
              height: 474,
              width: 300,
              borderRadius: 474,
              alignItems: "center",
              justifyContent: 'center',
              overflow: 'hidden',
              position: 'relative',
            }]}>
              {/* Image positioned behind the camera */}
              <Image
                source={require('@/assets/img/bigellipse.png')}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  height: '100%',
                  width: '100%',
                  borderRadius: 200,
                  zIndex: 1,
                }}
              />
              {/* Camera component */}
              <CameraPhoto
                ref={refFrontCamera}
                style={{
                  height: 474,
                  width: 346,
                  borderRadius: 200,
                  zIndex: 2,
                }}
                type={CameraType.front}
                onFacesDetected={detecting || dataFaces.length === 0 ? handlefaceDetected : undefined}
                faceDetectorSettings={{
                  mode: FaceDetector.FaceDetectorMode.accurate,
                  detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
                  runClassifications: FaceDetector.FaceDetectorClassifications.all,
                  minDetectionInterval: 1000,
                  tracking: true,
                }}
              />
            </View>

            <View style={tw`flex w-full items-center justify-around pr-6`}>
              <Progress.Bar progress={progressBar} width={341} height={20} color={colorpallet.blue} />
            </View>

            {start === 'Facial' ? (
              <View style={[tw`relative flex flex-row inset-x-0 w-full items-center justify-around px-6`]}>
                <Buttons
                  type='button'
                  text='Guardar'
                  disabled={detecting}
                  color={colorpallet.green}
                  style={tw`w-[166px] h-[42px]`}
                  onPress={handleSaveFunction}
                />
                <Buttons
                  type='button'
                  text='Reintentar'
                  color={colorpallet.textprimary}
                  style={tw`w-[166px] h-[42px]`}
                  onPress={restartModal}
                />
              </View>
            ) : (
              <View style={[tw`relative flex flex-row inset-x-0 w-full items-center justify-around pr-8`]}>
                <Buttons
                  type='button'
                  text='Ayuda'
                  color={colorpallet.blue}
                  style={tw`w-[336px] h-[50px]`}
                  onPress={() => {
                    console.log('Ayuda press');
                  }}
                />
              </View>
            )}


            <Modals heigt='80' stateappear={progressBar == 1}  >
              <View style={tw`flex-1 w-full justify-between pt-4`}>
                <View style={tw`flex flex-row w-full justify-around  `}>


                  <View style={tw`flex w-full  items-center flex-row justify-between`}>
                    <TouchableOpacity style={tw`flex items-center justify-end `} onPress={restartModal}>
                      <ArrowLeft color='black' />
                    </TouchableOpacity>

                    <View style={tw`flex items-start justify-start`}>
                      <Text style={tw`font-bold uppercase `}>CONFIRMACIÓN DE EMPLEADO</Text>
                    </View>
                    <View style={tw`flex w-[100px]`}></View>
                    <TouchableOpacity style={tw`flex items-center justify-end `} onPress={restartModal}>
                      <Cross color="black" />

                    </TouchableOpacity>

                  </View>

                </View>






              </View>

            </Modals>
          </ScrollView>


          : null : start == 'Enrolar' || start || start == 'IncidenciasFotografia' ? <><CameraPhoto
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
                  onPress={() => start === 'Enrolar' || start === 'IncidenciasFotografia' ? takeSelfie() : start ? takePictures() : null} />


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
                    navigates(read);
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
    alignItems: 'center',
    justifyContent: "center",
  },

  ellipseImage: {
    position: 'absolute', // To overlay image on camera
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },
  camera: {
    width: 346, // No 'px', just a number for the width
    height: 474, // No 'px', just a number for the height
    borderRadius: 5, // Half of the height for a circular/elliptical shape
    aspectRatio: 346 / 474, // Maintains the aspect ratio

    overflow: 'hidden', // Ensure content stays inside the rounded borders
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