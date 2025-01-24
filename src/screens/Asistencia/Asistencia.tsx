import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';

import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';

import { RootState } from '@/src/Store';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { navigates } from '@/RootNavigation';
import { resetScanneds, setScanneds } from '@/src/Store/access.store';
import GetLocation from 'react-native-get-location';
import AsistenciaQr from '@/src/Services/Qr.service';

import { DataEmpleado, PayloadReadingAsistance, QrInterface } from '@/src/interfaces/QrInterface';

import { useToast } from 'react-native-toast-notifications';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import moment from 'moment';
import { AttendanceButton } from '@/src/components/Common/AttendanceButton';
import { ScrollView } from 'react-native-gesture-handler';
import { decode, encode } from 'base-64';
import TokenService from '@/src/Services/token.service'
import FirmaAction from '@/src/Services/FirmaActions.service'
import { resetPicturemarked, setPictureMarked } from '@/src/Store/PictureMarked.store';
import { useRoute } from '@react-navigation/native';
import False from '@/src/Icons/False';

interface Latitude {
    longitud: number;
    latitude: number;
}


const Asistencia = () => {
    const dispatch = useAppDispatch();
    const [measures, setMeasures] = useState<Latitude>();
    const [dataEmployee, setDataEmployee] = useState<DataEmpleado>();
    const [state, setState] = useState<boolean>(false)
    const [stateNumber, setStateNumber] = useState<number>(0)

    const toast = useToast();
    const [url, setURL] = useState<string>()

    const { id_employee } = useAppSelector((state: RootState) => state.accessSlice);
    const { path, ref } = useAppSelector((state: RootState) => state.PictureMarkedSlice);






    const saveData = () => {
        dispatch(setScanneds({ active: true }));
        if (ref === 'I') {
            dispatch(resetPicturemarked())
            navigates('code', { start: 'Facial', read: 'Asistencia' });
        } else {
            navigates('code', { start: 'QR', read: 'Asistencia' });
        }

    };


    async function getURlBASe(): Promise<string> {
        const token = await TokenService.getFullToken();
        return `${process.env.API_PROTOCOL}` + decode(token?.connect as string);
    }

    const geolocationAndDataEmployee = useCallback(async () => {
        setState(true)
        const { latitude, longitude } = await GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 60000,
        });
        setURL(await getURlBASe())
        const payload: QrInterface = {
            employee_number: id_employee ? id_employee?.toString() : ``,
        };
        if (id_employee) {
            const response = (await AsistenciaQr.postEmployeeData(payload)).data;
            setMeasures({ latitude, longitud: longitude });
            setDataEmployee(response.data);
            setState(false)
        }

    }, [id_employee, stateNumber]);

    useEffect(() => {
        geolocationAndDataEmployee();
    }, [geolocationAndDataEmployee]);

    const registerAttendance = async (cause: string) => {
        setState(true)
        const payload: PayloadReadingAsistance = {
            employee_number: id_employee as string || '',
            cause,
            latitude: measures?.latitude?.toString() || '',
            longitude: measures?.longitud?.toString() || '',
        };
        

        try {
            const response = await AsistenciaQr.postReadingAssistance(payload);
            if (!response.data.success) {
                showToast(response.data.error as string, 'danger');
                setState(false)
                // setLoading(false)
            } else {
                // si tengo guardado una foto en redux entonces ejeuctar el segundo endpoint 
                //sino hay una foto entonces setLoading es false tambien
                setState(true)


                if (path && path.length > 0) {
                    const data = new FormData()
                    const token = await TokenService.getFullToken()
                    //@ts-ignore
                    data.append('id', response.data.data.id);
                    //@ts-ignore
                    data.append('document', {
                        uri: path,
                        name: path.split('/').pop(),
                        type: 'image/jpeg',
                    });
                    data.append('key', encode(`http://${decode(token?.connect as string)}/`));
                    const request = await FirmaAction.postMarkedImage(data)
                    const { message} = request.data.payload

                    showToast(message && message as string, "normal")


                  
                    setState(false)
                } else {
                    showToast('Debe de enviar una foto', 'danger')
                    return;
                }
                setStateNumber(stateNumber + 1)
                showToast(response.data.message as string, "normal")

                // setLoading(false)
            }
        } catch (error) {
            //@ts-ignore
            console.log(error.message)
            setState(false)
            //@ts-ignore
            showToast(error.message, 'error');
        }
    };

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
        <SecondaryLayout text="ASISTENCIA DE EMPLEADOS">
            <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw`flex-grow-1 w-full flex-grow `}>
                {!state ? <View style={tw`flex w-full items-center justify-around pt-4`}>
                    <View style={tw`flex-grow-1 w-[360px] bg-white rounded-lg items-center justify-around pt-2 shadow-lg`}>
                        <View style={tw`flex w-full items-center flex-row justify-start`}>
                            <Avatar
                                size={20}
                                rounded
                                containerStyle={[tw`w-[80px] h-[80px] mx-4`, { zIndex: 15 }]}
                                source={{ uri: `${url}${dataEmployee?.photo_url}` }}
                            />
                            <View style={tw`flex w-[200px] items-start justify-around`}>
                                <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg uppercase`}>{dataEmployee?.fullname}</Text>
                            </View>
                        </View>
                        <View style={tw`flex w-full items-start justify-start px-8 pt-1`}>
                            <Text style={tw`text-[${colorpallet.primary}] text-md uppercase`}>Puesto</Text>
                            <Text style={tw`text-[${colorpallet.primary}] font-bold text-md`}>{dataEmployee?.job || 'Cargando...'}</Text>

                            <Text style={tw`text-[${colorpallet.primary}] text-md uppercase mt-2`}>Departamento</Text>
                            <Text style={tw`text-[${colorpallet.primary}] font-bold text-md`}>{dataEmployee?.profit_name || 'Cargando...'}</Text>

                            <Text style={tw`text-[${colorpallet.primary}] text-md uppercase pt-2`}>Subdepartamento</Text>
                            <Text style={tw`text-[${colorpallet.primary}] font-semibold text-md`}>{dataEmployee?.sub_department_crew || 'Cargando...'}</Text>
                        </View>
                    </View>

                    <View style={tw`flex-grow-1 w-[360px] bg-white rounded-lg items-center justify-around mt-4 shadow-lg`}>
                        <View style={tw`flex w-full items-center flex-row justify-start`}>
                            <Text style={tw`text-[${colorpallet.primary}] font-bold text-md px-4 pt-2`}>Registro de entrada y salida</Text>
                        </View>
                        <View style={tw`flex-grow-1 w-full flex-row items-center justify-between`}>
                            {dataEmployee?.reading_assistances.slice(0, 2).map((assistance, index) => {
                                const titles = ['Entrada', 'Salida'];
                                const types = ['entry', 'departure'];


                                return (
                                    <AttendanceButton
                                        key={index}
                                        title={titles[index]}
                                        time={assistance.registration_time}
                                        onpress={() => {

                                            registerAttendance(types[index]);

                                        }}
                                        isRegistered={!!assistance.registration_time}
                                    />
                                );
                            })}
                        </View>

                        <View style={tw`flex w-full items-center flex-row justify-start`}>
                            <Text style={tw`text-[${colorpallet.primary}] font-bold text-sm px-4 pt-2`}>Registro de descanso/comida</Text>
                        </View>
                        <View style={tw`flex-grow-1 w-full flex-row items-center justify-between`}>
                            {dataEmployee?.reading_assistances.slice(2, 4).map((assistance, index) => {
                                const titles = ['Comida', 'Reg.Comida'];
                                const types = ['meal_start', 'meal_end'];

                                return (
                                    <AttendanceButton
                                        key={index + 2}
                                        title={titles[index]}
                                        time={assistance.registration_time}
                                        onpress={() => {

                                            registerAttendance(types[index]);

                                        }}
                                        isRegistered={!!assistance.registration_time}
                                    />
                                );
                            })}
                        </View>

                        <View style={tw`flex w-full items-center flex-row justify-start`}>
                            <Text style={tw`text-[${colorpallet.primary}] font-bold text-sm px-4 pt-2`}>Registro de tiempo extra</Text>
                        </View>
                        <View style={tw`flex-grow-1 w-full flex-row items-center justify-between`}>
                            {dataEmployee?.reading_assistances.slice(4).map((assistance, index) => {
                                const titles = ['HE entrada', 'HE salida'];
                                const types = ['extra_entry', 'extra_departure'];

                                return (
                                    <AttendanceButton
                                        key={index + 4}
                                        title={titles[index]}
                                        time={assistance.registration_time}
                                        onpress={() => {
                                            if (!assistance.registration_time) {
                                                registerAttendance(types[index]);
                                            }
                                        }}
                                        isRegistered={!!assistance.registration_time}
                                    />
                                );
                            })}
                        </View>

                    </View>
                    <View style={tw`flex w-[360px] pt-2`}>
                        <Buttons
                            color='#FF5B57'
                            type='button'
                            text='SIGUIENTE EMPLEADO'
                            icon
                            onPress={() => saveData()} />

                    </View>



                </View> : <View style={tw`flex-1 w-full items-center justify-center py-10`}>
                    <Avatar
                        size={150}
                        rounded
                        containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                        source={require('@/assets/img/clockgestorum.gif')}
                    />
                </View>}
            </ScrollView>

        </SecondaryLayout>
    );
};

export default Asistencia;

const styles = StyleSheet.create({});