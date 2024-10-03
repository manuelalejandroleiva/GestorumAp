import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';
import Possitive from '@/src/Icons/Possitive';
import PossitivePlus from '@/src/Icons/Possitive+';
import { getTime } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setTIme } from '@/src/Store/time.store';
import { RootState } from '@/src/Store';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { navigates } from '@/RootNavigation';
import { setScanneds } from '@/src/Store/access.store';
import GetLocation from 'react-native-get-location';
import AsistenciaQr from '@/src/Services/Qr.service';
import { useRoute } from '@react-navigation/native';
import { DataEmpleado, PayloadReadingAsistance, QrInterface } from '@/src/interfaces/QrInterface';
import { useFieldControl } from '@/lib/Forms';
import { useToast } from 'react-native-toast-notifications';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import moment from 'moment';
import { AttendanceButton } from '@/src/components/Common/AttendanceButton';

interface Latitude {
    longitud: number;
    latitude: number;
}


const Asistencia = () => {
    const dispatch = useAppDispatch();    
    const [measures, setMeasures] = useState<Latitude>();
    const [dataEmployee, setDataEmployee] = useState<DataEmpleado>();
    const [state,setState]=useState<boolean>(false)
    const toast = useToast();

    const route = useRoute();
    //@ts-ignore
    const { id_employee } = route.params;

    const saveData = () => {
        dispatch(setScanneds({ scanned: true }));
        navigates('code', { start: 'QR' });
    };

    const geolocationAndDataEmployee = useCallback(async () => {
        setState(true)
        const { latitude, longitude } = await GetLocation.getCurrentPosition({
            enableHighAccuracy: true,
            timeout: 60000,
        });
        const payload: QrInterface = {
            employee_number: id_employee as string,
        };
        if (id_employee) {
            const response = (await AsistenciaQr.postEmployeeData(payload)).data;
            setMeasures({ latitude, longitud: longitude });
            setDataEmployee(response.data);
            setState(false)
        }
        
    }, [id_employee]);

    useEffect(() => {
        geolocationAndDataEmployee();
    }, [geolocationAndDataEmployee]);

    const registerAttendance = async (cause: string) => {
        const payload: PayloadReadingAsistance = {
            employee_number: id_employee as string || '',
            schedule_id: dataEmployee?.schedule_id,
            cause,
            latitude: measures?.latitude?.toString() || '',
            longitude: measures?.longitud?.toString() || '',
        };
        try {
            const response = await AsistenciaQr.postReadingAssistance(payload);
            if (!response.data.success) {
                showToast(response.data.error as string, 'error');
            }else{
                showToast(response.data.message as string,"success")
            }
        } catch (error) {
            //@ts-ignore
            showToast(error.message);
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
            {!state? <View style={tw`flex w-full items-center justify-around pt-4`}>
                <View style={tw`flex-grow-1 w-[360px] bg-white rounded-lg items-center justify-around pt-2 shadow-lg`}>
                    <View style={tw`flex w-full items-center flex-row justify-start`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[80px] h-[80px] mx-4`, { zIndex: 15 }]}
                            source={{ uri: `${process.env.API_SIGNATURE}${dataEmployee?.photo_url}` }}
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
                                        if (!assistance.registration_time) {
                                            registerAttendance(types[index]);
                                        }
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
                                        if (!assistance.registration_time) {
                                            registerAttendance(types[index]);
                                        }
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
                                    onPress={() => {
                                        if (!assistance.registration_time) {
                                            registerAttendance(types[index]);
                                        }
                                    }}
                                    isRegistered={!!assistance.registration_time}
                                />
                            );
                        })}
                    </View>
                    <View style={tw`py-3`}></View>
                </View>
                <View style={tw`flex w-[360px] pt-4`}>
                    <Buttons
                        color='#FF5B57'
                        type='button'
                        text='SIGUIENTE EMPLEADO'
                        icon
                        onPress={() => saveData()} />

                </View>

            </View>:<View style={tw`flex-1 w-full items-center justify-center py-10`}>
              <Avatar
                size={150}
                rounded
                containerStyle={[tw`w-[200px] h-[200px] mx-4 `, { zIndex: 15 }]}
                source={require('@/assets/img/clockgestorum.gif')}
              />
            </View>}
        </SecondaryLayout>
    );
};

export default Asistencia;

const styles = StyleSheet.create({});