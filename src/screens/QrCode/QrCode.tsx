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

import { setScanneds } from "@/src/Store/access.store";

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
import { Avatar } from "react-native-elements";
import { Lines } from "@/src/Icons/Line";
import EmployeeService from "@/src/Services/Employee.serviice"
import { FacialData, FacialDataElement, FacialDataWrapper, FacialReadData, PickFacialWrapper } from "@/src/interfaces/FacialInterface";
import { setDocumentacion } from "@/src/Store/documentacion.store";
import Exclamation from "@/src/Icons/Exclamation";
import ExclamationIcon from "@/src/Icons/ExclamationIcon";




export function Qrcode() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraPhoto | null>(null);
  const refFrontCamera2 = useRef<CameraPhoto | null>(null);
  const refFrontCamera = useRef<CameraPhoto | null>(null)
  const [detected, setDetected] = useState<boolean>(false)
  const [facecamera, setFaceCamera] = useState<boolean>(false)
  const [dataFaces, setDataFaces] = useState<FacialData[]>([])
  const [progressBar, setProgressbar] = useState<number>(0)
  const [detecting, setDetecting] = useState(true);
  const [facesCount, setFacesCount] = useState(0);
  const [numberofTimes, setNumberofTimes] = useState<number>(19)

  const route = useRoute();
  const toast = useToast()


  //@ts-ignore
  const { start, read } = route.params;

  const [secondss, setSeconds] = useState(15); // Initial countdown seconds
  const data = useAppSelector((state: RootState) => state.RouteSlice);

  type select = 'Acerquese a la camara' | 'Alejese de la camara'
  const [imageArray, setImageArray] = useState<string[]>([]);
  const [facialData, setFacialData] = useState<boolean | null>(null)
  const [facialDataSave, setFacialDataSave] = useState<FacialDataElement | null>(null)
  const [statefar, setStateFar] = useState<boolean>(false)
  const [stateCameraFace, setCameraFace] = useState<select | null>('Acerquese a la camara')



  const dispatch = useAppDispatch();
  const dataElement = useAppSelector((state: RootState) => state.accessSlice);
  const dataFacial = useAppSelector((state: RootState) => state.facialSlice);
  const dataDocumentacion = useAppSelector((state: RootState) => state.DocumentacionSlice);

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
      setDataFaces([]);
      setProgressbar(0);
      setDetecting(true);
      setFacesCount(0);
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
    if (start === 'FacialRead') {
      dispatch(setScanneds({ active: false }));
      navigates('Inicio', {
        read: false,
      });
    } else if (start === 'Facial') {
      dispatch(setScanneds({ active: false }));
      navigates('Registro facial')
    } else {
      navigates(read, {
        read: false
      })
    }
  };

  const handleGoBackQr = () => {
    navigates(read, {
      read: false
    })
  }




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
          const faceCopy = { ...face };

          if (faceCopy.bounds) {
            const { origin, size } = faceCopy.bounds;
            faceCopy.bounds = {
              origin: { ...origin },
              size: { ...size }
            };
          }

          acc.push(faceCopy); // push faceCopy instead of face
        }
        return acc;
      }, []);

      //@ts-ignore
      const processedFaces = facedetected.map(face => {
        const { bounds, ...rest } = face;
        return rest;
      });
      //@ts-ignore
      setDataFaces((prevData) => [...prevData, ...processedFaces]);
      if (dataFaces.length <= (numberofTimes + 1)) {
        setFacesCount((prevCount) => {
          const newCount = prevCount + facedetected.length;
          if (start === 'Facial') {
            if (newCount === ((numberofTimes+1)/2) || newCount === (numberofTimes+1)) {              
              setProgressbar(1); 
              setCameraFace(null);              
              setDetecting(false);
              setTimeout(() => {
                setDetecting(true);
                if (newCount === ((numberofTimes+1)/2)) {                 
                  setProgressbar(0);
                  setCameraFace('Alejese de la camara');
                }
              }, 3000);
            } else if (newCount < ((numberofTimes+1)/2)) {
              
              const progress = newCount / ((numberofTimes+1)/2); // Fracción de la primera mitad
              setProgressbar(progress);
              setCameraFace('Acerquese a la camara');
            } else if (newCount < ((numberofTimes+1))) {
              // Actualizar el progreso para la segunda mitad
              const progress = (newCount - ((numberofTimes+1)/2)) / ((numberofTimes+1)/2); // Fracción de la segunda mitad
              setProgressbar(progress);
              setCameraFace('Alejese de la camara');
            }

          } else {
            setProgressbar(newCount * (1 / numberofTimes));
            if (newCount >= numberofTimes + 1) {
              setDetecting(false); // Detener la detección
            } else if (newCount < ((numberofTimes + 1) / 2)) {
              setCameraFace('Acerquese a la camara')
            } else if (newCount == ((numberofTimes + 1) / 2)) {
              setTimeout(() => {
                setCameraFace('Alejese de la camara')
              }, 5000);

            } else {
              setCameraFace('Alejese de la camara')
            }
          }


          return newCount;
        });

      }

    
    };
    

    if (dataFaces.length === (numberofTimes + 1) &&
      start === 'FacialRead') {
      const data: PickFacialWrapper = {
        facials: dataFaces
      }
      const request = (await EmployeeService.readFaces(data)).data
      if (request.data) {
        setFacialData(true)
        setFacialDataSave(request.data)
      } else {
        setFacialData(false)
      }


    }
  }








  const handleSaveFunction = async () => {

    const payload: FacialDataWrapper = {
      employee_id: dataFacial ? Number(dataFacial.idEmployee) : 0,
      facials: dataFaces
    }

    const request = (await EmployeeService.addFaces(payload)).data
    if (request.success) {
      showToast(request.message, 'normal')
      dispatch(setDocumentacion({ counter: dataDocumentacion.counter + 1 }))
      setStateFar(false)
      navigates('Registro facial', {
        read: 'code'
      })
    } else {
      showToast(request.message, "danger")
    }
  }








  const restartModal = () => {

    setDataFaces([]);
    setProgressbar(0);

    setDetecting(true);
    setFacesCount(0);
    setFacialData(null)
    setStateFar(false)
    setCameraFace(null)


  };









  return (
    <View style={styles.container}>
      {start == 'QR' ? dataElement.active ? (
        <><View style={tw`w-full items-start  justify-start pb-4 px-2 `}>
          <TouchableOpacity style={tw`flex items-center justify-center `} onPress={() => handleGoBackQr()}>
            <ArrowBack color="black" />
          </TouchableOpacity>
        </View><CameraPhoto
          ref={cameraref}
          style={tw`flex w-full h-[70%] bg-black`}
          onBarCodeScanned={handleBarCodeScanned}
          type={CameraType.back}
          barCodeScannerSettings={{
            barCodeTypes: ['qr'],
          }}
        >

          </CameraPhoto></>
      ) : null : start == 'Facial' || start === 'FacialRead' ?
        dataElement.active ?
          <ScrollView
            contentContainerStyle={tw`flex-grow-1 w-full items-center justify-around pr-6`}
            showsVerticalScrollIndicator={true}
          >
            <View style={tw`flex flex-row w-full items-center justify-between pt-8 pr-8`}>
              <TouchableOpacity style={tw`flex items-start justify-start px-2`} onPress={handleGoBack}>
                <ArrowBack color="black" />
              </TouchableOpacity>
              <View style={tw`flex w-full items-center justify-center`}>
                <Text style={tw`font-semibold text-lg text-center `}>Centra tu rostro en el óvalo</Text>
              </View>
            </View>

            <View
              style={[
                tw`flex w-full items-center justify-center `,
                {
                  height: 474,
                  width: 280,
                  borderRadius: 474,
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  position: "relative",
                },
              ]}
            >
              {/* Image positioned behind the camera */}
              <Image
                source={require("@/assets/img/bigellipse.png")}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  height: "100%",
                  width: "100%",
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
                onFacesDetected={
                  ((detecting || dataFaces.length === 0) && statefar) ||
                    start === 'FacialRead' ? handlefaceDetected : undefined
                }
                faceDetectorSettings={{
                  mode: FaceDetector.FaceDetectorMode.accurate,
                  detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
                  runClassifications: FaceDetector.FaceDetectorClassifications.all,
                  minDetectionInterval: 500,
                  tracking: true,
                }}
              />
              {/* Green dot in the middle of the camera */}
              <View
                style={[
                  {
                    position: "absolute",
                    height: 10, // Diameter of the dot
                    width: 10,
                    borderRadius: 5, // Half of the diameter for a circular shape
                    backgroundColor: "green",
                    zIndex: 3, // Ensure it stays on top
                  },
                ]}
              />
              {/* Left line at the top */}

            </View>


            <View
              style={[
                {
                  position: "absolute",
                  top: 260, // Adjust as needed for placement
                  left: 0, // Near the left edge
                  height: 6, // Thickness of the line
                  width: 80, // Length of the line
                  backgroundColor: colorpallet.green, // Color of the line
                  zIndex: -1,
                },
              ]}
            />
            {/* Right line at the top */}
            <View
              style={[
                {
                  position: "absolute",
                  top: 260, // Adjust as needed for placement
                  left: 330, // Near the left edge
                  height: 6, // Thickness of the line
                  width: 80, // Length of the line
                  backgroundColor: colorpallet.green, // Color of the line
                  zIndex: -1,
                }, ,
              ]}
            />




            <View style={tw`flex w-full items-center justify-around `}>
              <Text style={tw`font-bold text-sm`}>{stateCameraFace && stateCameraFace}</Text>

              <Progress.Bar progress={progressBar} width={341} height={20} color={colorpallet.blue} />
            </View>

            {start === 'Facial' ? (
              <View style={[tw`relative flex flex-col inset-x-0 w-full items-center justify-around px-6`]}>
                <Buttons
                  type='button'
                  text='Comenzar'
                  color={colorpallet.red}
                  style={tw`w-[200px] bottom-4`}
                  onPress={() => {
                    setStateFar(true)

                  }}
                />


                <View style={tw`flex flex-row items-center justify-around`} >
                  <Buttons
                    type='button'
                    text='Guardar'
                    disabled={dataFaces.length<numberofTimes+1}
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


              </View>
            ) : (
              <View style={[tw`relative flex flex-col  w-full items-center justify-around `]}>

                <Buttons
                  type='button'
                  text='Ayuda'
                  color={colorpallet.blue}
                  style={tw`w-[336px] h-[50px]`}
                  onPress={() => {
                    dispatch(setScanneds({ active: false }));
                    navigates('FacialCamera', {
                      start: 'FacialRead',
                      read: 'code'
                    })
                  }}
                />
              </View>
            )}


            <Modals heigt='100' stateappear={facialData === true}  >
              <View style={tw`flex-1 w-full justify-between pt-4`}>
                <View style={tw`flex  w-full items-center justify-between  `}>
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
                  <Avatar
                    size={20}
                    rounded
                    containerStyle={[tw`w-[114px] h-[114px]`, { zIndex: 15 }]}
                    source={{ uri: `https://${facialDataSave?.photo}` }}
                  />
                  <View style={tw`flex flex-row w-full items-center justify-around`}>
                    <Text style={tw`font-bold text-lg`}> {facialDataSave?.fullname}</Text>


                  </View>

                  <Lines color="#DADADA" />

                  <View style={tw`flex w-[323px] items-center justify-between`}>
                    <Text style={tw`font-bold `}>¿Es usted el siguiente empleado? De ser así, presiona el botón “CONFIRMAR”.</Text>

                  </View>

                  <View style={tw`flex w-full items-center justify-between my-2`}>
                    <Buttons
                      color={colorpallet.red}
                      type='button'
                      text='Confirmar'
                      onPress={() => {

                        dispatch(setScanneds({ active: false, id_employee: facialDataSave?.id.toString() }))
                        navigates('Asistencia')
                      }}
                      style={tw`w-[319px] h-[35.73px] mb-2`} // Add margin-bottom
                    />
                    <Buttons
                      color={colorpallet.textprimary}
                      type='button'
                      text='Reintentar'
                      onPress={() => restartModal()}
                      style={tw`w-[319px] h-[35.73px]  mt-2`} // Add margin-bottom
                    />
                    <Buttons
                      color={colorpallet.gray}
                      type='button'
                      text='Cancelar'
                      onPress={() => restartModal()}
                      style={tw`w-[319px] h-[35.73px] mt-4`} // Add margin-bottom
                    />
                  </View>
                </View>
              </View>

            </Modals>

            <Modals heigt='65' stateappear={facialData === false}  >
              <View style={tw`flex-1 w-full justify-between pt-4`}>
                <View style={tw`flex  w-full items-center justify-between  `}>
                  <ExclamationIcon />
                  <View style={tw`flex flex-row w-[217px] items-center justify-around`}>
                    <Text style={tw`font-bold text-lg`}>¡Empleado no reconocido!</Text>


                  </View>

                  <View style={tw`flex-grow-1 flex-row w-[280px] items-center justify-around`}>
                    <Text style={tw` text-lg`}>No hemos encontrado a ningún empleado que coincida con el rostro ingresado, favor de verificar su iluminación y ángulo.</Text>


                  </View>
                  <View style={tw`flex flex-row w-full items-center justify-between my-2`}>
                    <Buttons
                      color={colorpallet.textprimary}
                      type='button'
                      text='Reintentar'
                      style={tw`w-[180px] h-[80px] mb-2`} // Add margin-bottom
                      onPress={restartModal}

                    />
                    <Buttons
                      color={colorpallet.gray}
                      type='button'
                      text='Cancelar'
                      style={tw`w-[180px] h-[80px] mb-2`} // Add margin-bottom
                      onPress={restartModal}

                    />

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
                  onPress={
                    handleGoBack
                  } />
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
