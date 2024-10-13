import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import SecondaryLayout from '@/src/layouts/SecondaryLayout'
import { tw } from '@/lib'
import { ArrowFront } from '@/src/Icons/ButtonArrowFront'
import TextInput from '@/src/components/Common/TextInput'
import { navigates } from '@/RootNavigation'
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks'
import { RootState } from '@/src/Store'
import { Avatar } from 'react-native-elements'
import { colorpallet } from '@/src/color/color'
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { setScanneds } from '@/src/Store/access.store'
import { ScrollView } from 'react-native-gesture-handler'
import { Modals } from '@/src/components/Modal'
import ArrowLeft from '@/src/Icons/ArrowLeft'
import Cross from '@/src/Icons/Cross'
import IncidenciaService from '@/src/Services/Incidencias.service'
import { DataModel, Datum } from '@/src/interfaces/IncidenciasInterface'
import * as FileSystem from 'expo-file-system';
import { useFieldControl } from '@/lib/Forms'
import CircleYellow from '@/src/Icons/CircleYellow'
import Circlegray from '@/src/Icons/CircleGray'
import { setIncidenciaFotografia } from '@/src/Store/Incidenciafotografia.store'
import TokenService from '@/src/Services/token.service'
import { decode, encode } from 'base-64'
import FirmaService from '@/src/Services/FirmaActions.service'
import { Payload } from '@/src/interfaces/EnrolleEmployeeInterface'
import { resetFacial } from '@/src/Store/facial.store'
import { setDocumentacion } from '@/src/Store/documentacion.store'
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useToast } from 'react-native-toast-notifications'



const IncidenciasFotografia = () => {
    const data = useAppSelector((state: RootState) => state.IncidenciaFotografiaSlice);
    const dataDocumentacion = useAppSelector((state: RootState) => state.DocumentacionSlice);
    const [arrayIncidencias, setArrayIncidencia] = useState<Datum[]>()
    const facialData = useAppSelector((state: RootState) => state.facialSlice);

    const toast = useToast()

    const [stateManagement, setStateManagement] = useState([
        { appear: false },


    ]);

    const dataModal = {
        incidencia: useFieldControl<DataModel>({}, []),
        observation: useFieldControl<string>("", [])
    }

    const dispatch = useAppDispatch()

    const [state, setState] = useState<boolean>(false);

    const getDataAsistencia = useCallback(async () => {
        const request_name = (await IncidenciaService.EmployeesGetAllIncidence()).data.data
        setArrayIncidencia(request_name)


    }, [data.incidencia])

    useEffect(() => {
        getDataAsistencia()

    }, [getDataAsistencia])




    const imageUri = facialData.picture
    const openCloseModal = (id: number) => {
        setStateManagement(prevState =>
            prevState.map((item, index) =>
                index === id ? { ...item, appear: !item.appear } : item
            )
        );
    };

    const modifyIncidencia = () => {
        dispatch(setIncidenciaFotografia(
            {
                name: dataModal.incidencia.value.name as string,
                incidencia: data.incidencia
            }))
        openCloseModal(0)
    }


    async function convertLocalImageToBase64(fileUri: string): Promise<string | null> {
        try {
            const base64String = await FileSystem.readAsStringAsync(fileUri, {
                encoding: FileSystem.EncodingType.Base64,
            });
            const mimeType = 'image/jpeg';
            const base64Image = `data:${mimeType};base64,${base64String}`;
            return base64Image;
        } catch (error) {
            console.error('Error al convertir la imagen a base64:', error);
            return null;
        }
    }


    const saveData = async () => {

        if (dataModal.incidencia.value.id) {
            try {

                setState(true)
                const token = await TokenService.getFullToken()
                const valueIncidencianotselected = arrayIncidencias?.find(s => s.name === data.name)?.id
                const formData = new FormData();
                //@ts-ignore
                formData.append('id', data.id as number);
                //@ts-ignore
                formData.append('incident_type_id', valueIncidencianotselected);
                formData.append('observations', dataModal.observation.value);
                //@ts-ignore
                formData.append('user_id', token ? token.user?.id || 0 : 0);
                formData.append('key', encode(`http://${decode(token?.connect as string)}/`));
                if (imageUri) {
                    //@ts-ignore
                    formData.append('manifest_image', {
                        uri: imageUri,
                        name: imageUri.split('/').pop(),
                        type: 'image/jpeg',
                    });
                }
                const request = (await FirmaService.modifyIncidence(formData)).data
                if (request.success) {
                    dispatch(resetFacial())
                    dispatch(
                        setDocumentacion({
                            idEmployee: request.payload.incident.employee_id.toString(),
                            counter: dataDocumentacion.counter + 1
                        }))
                    setState(false)
                    navigates('IncidenciasAction')
                } else {
                    showToast(request.error, 'danger')
                }

            } catch (error) {
                //@ts-ignore
                showToast(error.message, "danger")
            }
        } else {
            navigates('IncidenciasAction')
        }




    }


    const showToast = (msg: string, type: string) => {
        toast.show(msg, {
            placement: 'bottom',
            type,
            duration: 3000,
            successColor: colorpallet.red,
            successIcon: <FontAwesome name="check" size={18} color="white" />,
        });
    };
    return (
        <SecondaryLayout text='REGISTRAR INCIDENCIA'>
            {!state ? <ScrollView scrollToOverflowEnabled scrollEnabled style={tw`flex-grow-1 w-full p-4`}>
                <View style={tw`bg-white rounded-lg shadow-lg p-4 mb-4`}>
                    <View style={tw`flex-row justify-between items-center`}>
                        <Text style={tw`text-md font-bold`}>Incidencia: {data.incidencia}</Text>

                    </View>
                    <View style={tw`flex w-full items-start justify-start my-1 `}>
                        <Text style={tw`text-md font-semibold my-1`}> Incidencias:</Text>

                    </View>
                    <TouchableOpacity
                        onPress={() => openCloseModal(0)}
                        style={tw`flex flex-row bg-white rounded-lg h-[49px] border border-gray-400 border-[1px] justify-between items-start pt-2  `}>
                        <Text style={tw`flex px-4 pt-1`}>{data.name}</Text>
                        <View style={tw`flex items-end justify-end px-2`}>
                            <ArrowFront color='black' />

                        </View>


                    </TouchableOpacity>

                    <ScrollView scrollToOverflowEnabled scrollEnabled contentContainerStyle={tw`flex w-full items-start justify-between `}>
                        <Text style={tw`text-md font-semibold top-4`}> Observaciones:</Text>
                        <TextInput
                            multiline
                            numberOfLines={6}
                            scrollEnabled={true}
                            onChangeText={(s) => dataModal.observation.handleInputValue(s)}
                            style={[tw`  bg-white rounded-lg max-h-[80px] border border-gray-400 border-[1px] justify-between items-start  `, { verticalAlign: 'top' }]}
                            inputStyle={{ fontSize: 12 }}
                        />

                    </ScrollView>

                </View>
                <TouchableOpacity
                    style={tw`flex bg-gray-200 rounded-lg h-[200px] justify-center items-center mb-4`}
                    onPress={() => {
                        dispatch(setScanneds({ scanned: false }));
                        navigates('code', { start: 'IncidenciasFotografia', read: 'IncidenciaFotografia' });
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





                <View style={tw`flex w-full items-center justify-center pb-4 px-4`}>

                    <Buttons
                        color={colorpallet.green}
                        type="button"
                        text="Guardar"
                        style={tw`w-[350px] `}

                        onPress={() => saveData()}

                    />


                </View>




            </ScrollView> :
                <><View style={tw`flex-1 w-full items-center justify-center py-10`}>
                    <Avatar
                        size={150}
                        rounded
                        containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                        source={require('@/assets/img/clockgestorum.gif')} />
                </View></>}

            <Modals heigt="130" stateappear={stateManagement[0].appear}>
                <View style={tw`flex-grow-1 justify-between`}>
                    <View style={tw`flex w-full h-[50px] items-center flex-row justify-between`}>
                        <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(0)}>
                            <ArrowLeft color="black" />
                        </TouchableOpacity>
                        <View style={tw`flex items-start justify-start`}>
                            <Text style={tw`font-bold uppercase`}>Modificar Incidencia</Text>
                        </View>
                        <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(0)}>
                            <Cross color="black" />
                        </TouchableOpacity>
                    </View>


                    <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw`  w-full flex-grow bg-white`}>
                        {arrayIncidencias?.flatMap((s, t) => {
                            return (
                                <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`} onPress={() => {
                                    dataModal.incidencia.handleInputValue({
                                        id: s.id,
                                        name: s.name
                                    })
                                }}>
                                    <View style={tw`flex flex-row w-full items-center justify-between`}>
                                        {dataModal.incidencia.value.name === s.name ?
                                            <><Text style={tw`font-bold`}>{s.name}</Text><View style={tw`flex  items-center justify-end`}>

                                                <CircleYellow />

                                            </View></> :
                                            <><Text style={tw`font-normal`}>{s.name}</Text><View style={tw`flex items-center justify-end`}>
                                                <Circlegray />

                                            </View></>}

                                    </View>


                                </TouchableOpacity>


                            )
                        })}
                    </ScrollView>



                    <View style={tw`flex w-full items-center justify-center pb-4 px-4`}>

                        <Buttons
                            color={colorpallet.green}
                            type="button"
                            text="Guardar"
                            style={tw`w-[350px] `}
                            onPress={modifyIncidencia} />


                    </View>




                </View>
            </Modals>


        </SecondaryLayout>
    )
}

export default IncidenciasFotografia

const styles = StyleSheet.create({})