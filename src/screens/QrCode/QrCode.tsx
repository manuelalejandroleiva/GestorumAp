import React, { useState, useEffect, useCallback, useRef } from "react";
import { Text, View, StyleSheet, TouchableOpacity, Platform, Dimensions, Image, ScrollView, SafeAreaView } from "react-native";

import { Camera, Camera as CameraPhoto, CameraType } from "expo-camera/legacy";
import * as FaceDetector from "expo-face-detector";
import { navigates } from "@/RootNavigation";
import { tw } from "@/lib";

import { useAppDispatch, useAppSelector } from "@/src/Store/hooks";
import { RootState } from "@/src/Store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setPicture } from "@/src/Store/Picture.store";
import { useFocusEffect, useRoute } from "@react-navigation/native";
import QrService from "@/src/Services/Qr.service"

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
import { decode as base64Decode } from 'base-64';
import Marker, { ImageFormat, Position, TextBackgroundType } from "react-native-image-marker"


import { FacialData, FacialDataElement, FacialDataWrapper, FacialReadData, PickFacialWrapper } from "@/src/interfaces/FacialInterface";
import TokenService from '@/src/Services/token.service'

import ThirdLayout from '@/src/layouts/ThirdLayout'
import { CustomDropdown as DropDown } from "@/src/components/Dropdown/Dropdown";
import { DropDownItem } from "@/src/components/Common/Dropdown";
import Lupa from "@/src/Icons/Lupa";
import { useFieldControl } from "@/lib/Forms";
import { DatumEmplotee } from "@/src/interfaces/QrInterface";
import { Avatar } from "react-native-elements";
import { setPictureMarked } from "@/src/Store/PictureMarked.store";




export function Qrcode() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const cameraref = useRef<CameraPhoto | null>(null);
  const refFrontCamera2 = useRef<CameraPhoto | null>(null);
  const [valDropDown, setValDropDown] = useState<string>()
  const [connect, setConnect] = useState<string>()

  const refFrontCameraEvidence = useRef<CameraPhoto | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const [facecamera, setFaceCamera] = useState<boolean>(false)
  const [dataFaces, setDataFaces] = useState<FacialData[]>([])
  const [progressBar, setProgressbar] = useState<number>(0)
 
  const [detecting, setDetecting] = useState(true);
  const [facesCount, setFacesCount] = useState(0);
  const [pictures, setPictures] = useState<string | null>()

  const [peopleDropdown, setPeopleDropDown] = useState<DropDownItem[]>()
  const [peopleDropdownonly, setPeopleDropDownOnly] = useState<DropDownItem>()


  const route = useRoute();
  const toast = useToast()
  const { height } = Dimensions.get('window');
  const isSmallScreen = height < 350;

  const fieldcontrol = {
    search: useFieldControl<string>("", [])

  }

  


  //@ts-ignore
  const { start, read } = route.params;
  const [imageArray, setImageArray] = useState<string[]>([]);
  const [stateCamera, setStateCamera] = useState<boolean>(false)





  const dispatch = useAppDispatch();
  const dataElement = useAppSelector((state: RootState) => state.accessSlice);
  const dataFacial = useAppSelector((state: RootState) => state.facialSlice);
  const { path } = useAppSelector((state: RootState) => state.PictureMarkedSlice);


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
    const tokenconnect = await TokenService.getFullToken()
    setConnect(tokenconnect?.connect)

    setHasPermission(permissionGranted);
  }, []);
  useFocusEffect(

    useCallback(() => {
      // When the screen is focused, you can start or resume the camera
      setLoading(true)
      setDataFaces([]);
      setProgressbar(0);
      setDetecting(true);
      setPictures(null)
      setStateCamera(false)
      start === 'FacialRead' && fieldcontrol.search.handleInputValue("")
      setFacesCount(0);
      start === 'FacialRead' && setPeopleDropDownOnly(undefined)
      setLoading(false)
      return () => {
        // Cleanup logic when the screen is unfocused
        setScanned(false);
        setLoading(false)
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
      navigates('Identificacion Facial')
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

    navigates('Asistencia');
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission...</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }



  // const handlefaceDetected = async ({ faces }: { faces: any[] }) => {
  //   if (faces.length) {
  //     const facedetected = faces.reduce((acc, face) => {
  //       if (acc.length < numberofTimes) {
  //         const faceCopy = { ...face };

  //         if (faceCopy.bounds) {
  //           const { origin, size } = faceCopy.bounds;
  //           faceCopy.bounds = {
  //             origin: { ...origin },
  //             size: { ...size }
  //           };
  //         }

  //         acc.push(faceCopy); // push faceCopy instead of face
  //       }
  //       return acc;
  //     }, []);

  //     //@ts-ignore
  //     const processedFaces = facedetectrelativeed.map(face => {
  //       const { bounds, ...rest } = face;
  //       return rest;
  //     });
  //     //@ts-ignore
  //     setDataFaces((prevData) => [...prevData, ...processedFaces]);
  //     if (dataFaces.length <= (numberofTimes + 1)) {
  //       setFacesCount((prevCount) => {
  //         const newCount = prevCount + facedetected.length;
  //         if (start === 'Facial') {
  //           if (newCount === ((numberofTimes + 1) / 2) || newCount === (numberofTimes + 1)) {
  //             setProgressbar(1);
  //             setCameraFace(null);
  //             setDetecting(false);
  //             setTimeout(() => {
  //               setDetecting(true);
  //               if (newCount === ((numberofTimes + 1) / 2)) {
  //                 setProgressbar(0);
  //                 setCameraFace('Alejese de la camara');
  //               }
  //             }, 3000);
  //           } else if (newCount < ((numberofTimes + 1) / 2)) {

  //             const progress = newCount / ((numberofTimes + 1) / 2); // Fracción de la primera mitad
  //             setProgressbar(progress);
  //             setCameraFace('Acerquese a la camara');
  //           } else if (newCount < ((numberofTimes + 1))) {
  //             // Actualizar el progreso para la segunda mitad
  //             const progress = (newCount - ((numberofTimes + 1) / 2)) / ((numberofTimes + 1) / 2); // Fracción de la segunda mitad
  //             setProgressbar(progress);
  //             setCameraFace('Alejese de la camara');
  //           }

  //         } else {
  //           setProgressbar(newCount * (1 / (numberofTimes + 1)));

  //         }


  //         return newCount;
  //       });

  //     }


  //   };
  //   if (dataFaces.length === (numberofTimes + 1) &&
  //     start === 'FacialRead') {
  //     const data: PickFacialWrapper = {
  //       facials: dataFaces
  //     }
  //     const request = (await EmployeeService.readFaces(data)).data
  //     if (request.data) {
  //       setFacialData(true)
  //       setFacialDataSave(request.data)
  //     } else {
  //       setFacialData(false)
  //     }


  //   }
  // }













  const handleSaveFunction = async () => {
    if (refFrontCameraEvidence.current) {

      try {
        const datas = await refFrontCameraEvidence.current.takePictureAsync();
        const newImagePath = datas?.uri;

        if (newImagePath) {
          const options = {
            // background image
            backgroundImage: {
              src: newImagePath,
              scale: 1,
            },
            watermarkTexts: [{
              text: new Date().toLocaleDateString(),
              position: {
                position: Position.bottomCenter,
              },
              style: {
                color: colorpallet.white,
                fontSize: 100,
                fontName: 'Arial',
                shadowStyle: {
                  dx: 10,
                  dy: 10,
                  radius: 10,
                  color: colorpallet.shadowstyle,
                },
              },
            }],
            scale: 1,
            quality: 100,
            filename: newImagePath.substring(newImagePath.lastIndexOf('/') + 1, newImagePath.length),
            saveFormat: ImageFormat.jpg,
          };

          //@ts-ignore
          const markedImage = await Marker.markText(options);
          const structuredImage = `file://` + markedImage;
          // Update the state with the new image
          dispatch(setPictureMarked({ path: structuredImage, ref: 'I' }));
          setStateCamera(true);
          setPictures(structuredImage);  // Ensure this state updates properly
        } else {
          showToast('Debe de activar la camara y tomar una fotografia', "info");
        }

      } catch (error) {
        console.error('Error saving image:', error);
      }

    } else {
      showToast('Debe de seleccionar una foto', 'danger')
    }
  };



  const handleAcceptFunction = () => {
    if (pictures) {
      if (fieldcontrol.search.value.length > 0) {
        // Navigate to the "Asistencia" page if the picture is accepted
        dispatch(setScanneds({ active: true, id_employee: peopleDropdownonly?.value }));
        navigates('Asistencia');
      } else {
        showToast('Debe de seleccionar una persona en buscar empleados ', 'info')
      }
    } else {
      showToast('Debe de activar la camara presionando el boton de capturar ', 'info')
    }
  };












  function capitalizeFirstLetter(name: string) {
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }

  function transformName(varia: string) {
    return varia
      .split(' ')
      .map(capitalizeFirstLetter)
      .join(' ');
  }






  const filterSearch = async (search: string) => {
    try {
      if (search.length >= 3) {
        setLoading(true)
        const res = (await QrService.searchingPersons(search)).data;
        if (res.success) {          
          const newDropdownItems = res.data.map((s: DatumEmplotee) => ({
            label: transformName(s.fullname),
            value: s.employee_number.toString(),
            image: s.photo
          }));
          setLoading(false)

          setPeopleDropDown(newDropdownItems);
        } else {
          setLoading(false)
          showToast(res.message, "danger");
        }
      }
    } catch (error) {
      //@ts-ignore
      console.log(error.message);
    }
  };


  const imageSource = peopleDropdownonly?.image?.includes('no-image') ? require('@/assets/img/imge.jpg') : { uri: peopleDropdownonly?.image };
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
          <ThirdLayout text='Evidencia Facial' route={'Inicio'} start={start} option>
            <View
              style={[
                tw`flex-grow-1  `,
                {
                  height: isSmallScreen ? 400 : 250, // Adjust the height based on screen height
                  width: 349,

                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  position: "relative",
                },
              ]}
            >
              {/* Image positioned behind the camera */}

              {/* Camera component */}
              <View style={tw`flex w-[350px] items-center justify-around `}>
                <DropDown

                  autoCorrect={false}
                  leftIcon={<Lupa color="#B9B9B9" />}
                  loading={loading}
                  placeholder="Buscar empleados"
                  value={fieldcontrol.search.value}
                  style={tw`w-[340px] rounded`}

                  onChangeText={s => filterSearch(s)}

                  onSelect={async (newVal: DropDownItem) => {
                    const token = await TokenService.getFullToken()
                    setPeopleDropDownOnly({
                      label: newVal.label,
                      value: newVal.value,
                      image: `https://${base64Decode(token?.connect as string)}/${newVal.image !== 'no-image' ? newVal.image : `no-image`}`
                    })

                    fieldcontrol.search.handleInputValue(newVal.label)
                  }}
                  data={peopleDropdown}
                />

              </View>


              {!stateCamera ? (
                <TouchableOpacity
                  style={tw`flex w-full h-[60%] bg-[${colorpallet.grayred}]  items-center justify-around`}
                  onPress={() => setStateCamera(true)}
                >
                  <Image source={require('@/assets/img/Camera.png')} style={tw`w-[250px]`} />
                </TouchableOpacity>
              ) : (
                !pictures ? (
                  <CameraPhoto
                    ref={refFrontCameraEvidence}
                    style={tw`flex w-full h-[60%] bg-black `}
                    type={CameraType.front}
                  />
                ) : (
                  <View style={[tw`flex w-full h-[60%] bg-black `]}>
                    <Image
                      source={{ uri: path && path }}
                      style={tw`w-[350px] h-full`}
                    />
                  </View>
                )
              )}

              <View style={tw`flex w-full flex-row items-center justify-between`}>
                <Image style={{ width: 75, height: 75, zIndex: 15 }} source={imageSource} />
                <View style={tw`flex w-[250px] items-center justify-start flex-wrap pt-1 px-2`}>
                  <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>
                    {peopleDropdownonly?.label}
                  </Text>
                </View>


              </View>





              <View style={tw`flex flex-row w-full items-end justify-between pt-4`}>
                <Buttons
                  type='button'
                  text={pictures ? `Aceptar` : `Capturar`}


                  color={colorpallet.green}
                  style={tw`w-[166px] h-[42px] `}
                  onPress={pictures ? handleAcceptFunction : handleSaveFunction} // Different handlers based on the condition
                />
                <Buttons
                  type='button'
                  text='Reintentar'
                  color={colorpallet.textprimary}
                  style={tw`w-[166px] h-[42px] `}
                  onPress={() => {
                    setPictures(null)
                    setStateCamera(false)
                    // fieldcontrol.search.handleInputValue("")
                    // start === 'FacialRead' && setPeopleDropDownOnly(undefined)

                  }}
                />
              </View>




            </View>


          </ThirdLayout>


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
