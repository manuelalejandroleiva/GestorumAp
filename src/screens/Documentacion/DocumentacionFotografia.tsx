import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, Dimensions, Platform } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Plus from '@/src/Icons/plus';
import Minus from '@/src/Icons/Minus';
import * as FileSystem from 'expo-file-system';
import BtnPrev from '@/src/Icons/btnPrev';
import BtnGetStarted from '@/src/Icons/btnGetStarted';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { RootState } from '@/src/Store';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { navigates } from '@/RootNavigation';
import { resetPicture, setPicture } from '@/src/Store/Picture.store';
import { setScanneds } from '@/src/Store/access.store';
import { DocumentacionPayload } from '@/src/interfaces/DocumentacionInterface';
import { decode, encode } from 'base-64';
import TokenService from '@/src/Services/token.service';
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useToast } from 'react-native-toast-notifications';
import DocumentacionService from '@/src/Services/Documentacion.service';
import { setDocumentacion } from '@/src/Store/documentacion.store';
import { Avatar } from 'react-native-elements';
import { tw } from '@/lib';
import * as Sharing from 'expo-sharing';
import * as ImageManipulator from 'expo-image-manipulator';


const { width, height } = Dimensions.get('window');

const DocumentacionFotografia = () => {
    const routes = useRoute();
    const dispatch = useAppDispatch();
    const data = useAppSelector((state: RootState) => state.pictureSlice);
    const dataDocumentacion = useAppSelector((state: RootState) => state.DocumentacionSlice);
    const [state, setState] = useState<boolean>(false);
    const toast = useToast();
    const [payload, setPayload] = useState<any>()
    const [index, setIndex] = useState<number>(0);

    const imageUri = data.path.length > 0 ? data.path[index] : null;

    const changePictureminus = () => {
        setIndex(prev => (prev > 0 ? prev - 1 : prev));
    };

    const changePictureplus = () => {
        setIndex(prev => (prev < data.path.length - 1 ? prev + 1 : prev));
    };

    const reducePicture = () => {
        let elementArray = [...data.path];
        elementArray.pop();
        if (elementArray.length === 0) {
            dispatch(resetPicture());
            setIndex(0);
        } else {
            dispatch(setPicture({
                path: elementArray,
                amount: elementArray.length
            }));
            setIndex(Math.max(0, elementArray.length - 1));
        }
    };

    async function convertLocalImageToBase64(): Promise<string[] | null> {
        let list: string[] = [];
        const pdfPageHeight = 842; // Altura de una hoja A4 en píxeles (a 72 DPI)

        try {
            for (let image of data.path) {
                // Obtener las dimensiones de la imagen original
                const originalImage = await ImageManipulator.manipulateAsync(
                    image,
                    [],
                    { compress: 1, format: ImageManipulator.SaveFormat.JPEG }
                );

                // Calcular la nueva altura manteniendo la relación de aspecto
                const aspectRatio = originalImage.width / originalImage.height;
                const newHeight = pdfPageHeight;
                const newWidth = newHeight * aspectRatio;

                // Redimensionar la imagen
                const manipulatedImage = await ImageManipulator.manipulateAsync(
                    originalImage.uri,
                    [{ resize: { width: Math.round(newWidth), height: newHeight } }],
                    { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
                );

                // Leer la imagen redimensionada como base64
                const base64String = await FileSystem.readAsStringAsync(manipulatedImage.uri, {
                    encoding: FileSystem.EncodingType.Base64,
                });
                const mimeType = 'image/jpeg';
                const base64Image = `data:${mimeType};base64,${base64String}`;
                list.push(base64Image);
            }
            return list;
        } catch (error) {
            console.error('Error al convertir la imagen a base64:', error);
            return null;
        }
    }




    const postPictures = async () => {
        try {
            if (imageUri) {
                setState(true)
                const token = await TokenService.getFullToken();                
                const formData = new FormData();
                data.path.forEach((imageUri) => {
                    //@ts-ignore
                    formData.append('images[]', {
                        uri: imageUri,
                        name: imageUri.split('/').pop(),  // Extrae el nombre del archivo de la URI
                        type: 'image/jpeg'                // Asumiendo que son imágenes en formato JPEG
                    });
                });

                //@ts-ignore
                formData.append('id', (dataDocumentacion?.id ?? 0));
                formData.append('key', encode(`http://${decode(token?.connect as string)}/`));

                // Aquí ya estarán las imágenes en el FormData
                const request = (await DocumentacionService.postDocuments(formData)).data;
                if (request.success) {
                    showToast(request.payload.message, "success");
                    dispatch(resetPicture());
                    dispatch(setDocumentacion({ ...dataDocumentacion, idEmployee: dataDocumentacion.idEmployee }));
                    setState(false);
                    navigates('DEmpleados');
                } else {
                    setState(false)
                    showToast(request.error as string, "error");
                }
            } else {
                showToast("Debe de existir al menos una imagen", "error");
            }

        } catch (error) {
            //@ts-ignore
            console.log('Data', error.error);
            showToast("Hubo un error de servidor", "error");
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

    return (
        <SecondaryLayout text='DOCUMENTACIÓN DE EMPLEADOS'>
            <View style={tw`flex-1 w-full p-4`}>
                <View style={tw`bg-white rounded-lg shadow-lg p-4 mb-4`}>
                    <View style={tw`flex-row justify-between items-center`}>
                        <Text style={tw`text-lg`}>Documento</Text>
                        <Text style={tw`text-lg`}>Páginas</Text>
                    </View>
                    <View style={tw`flex-row justify-between items-center`}>
                        <Text style={tw`text-sm`}>{dataDocumentacion.namedocument}</Text>
                        <View style={tw`flex-row items-center`}>
                            <TouchableOpacity onPress={() => {
                                dispatch(setScanneds({ scanned: false }));
                                navigates('code', { start: 'Picture' });
                            }}>
                                <Plus color="#00ACAC" width='18' height='18' />
                            </TouchableOpacity>
                            <View style={tw`flex-row px-1`}>
                                <Text style={tw`text-sm text-[${colorpallet.textprimary}]`}>{data.path.length === 0 ? 0 : index + 1}</Text>
                                <Text style={tw`text-sm`}> de </Text>
                                <Text style={tw`text-sm text-[${colorpallet.textprimary}]`}>{data.path.length}</Text>
                            </View>
                            <TouchableOpacity onPress={reducePicture}>
                                <Minus color="#DF2929" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <TouchableOpacity
                    style={tw`flex bg-gray-200 rounded-lg h-1/2 justify-center items-center mb-4`}
                    onPress={() => {
                        dispatch(setScanneds({ scanned: false }));
                        navigates('code', { start: true });
                    }}
                >
                    {!state ? imageUri ? (
                        <Image source={{ uri: imageUri }} style={tw`w-full h-full rounded-lg`} resizeMode="cover" />
                    ) : (
                        <Image source={require('@/assets/img/Camera.png')} style={tw`w-1/2 h-1/2`} />
                    ) : (
                        <View style={tw`flex-1 justify-center`}>
                            <Avatar size={150} rounded source={require('@/assets/img/clockgestorum.gif')} />
                        </View>
                    )}
                </TouchableOpacity>

                <View style={tw`flex-row items-center justify-around mb-4`}>
                    <TouchableOpacity onPress={changePictureminus}>
                        <BtnPrev />
                    </TouchableOpacity>
                    <Text>{data.path.length === 0 ? 0 : index + 1} de {data.path.length}</Text>
                    <TouchableOpacity onPress={changePictureplus}>
                        <BtnGetStarted />
                    </TouchableOpacity>
                </View>

                <View style={tw`items-center`}>
                    <Buttons
                        type='button'
                        text='Guardar'
                        color={colorpallet.green}
                        onPress={postPictures}
                        style={tw`w-4/5 h-10`}
                    />
                </View>
            </View>
        </SecondaryLayout>
    );
};

export default DocumentacionFotografia;
