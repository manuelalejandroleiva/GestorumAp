import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import { Avatar } from 'react-native-elements';
import { colorpallet } from '@/src/color/color';
import { ArrowFront } from '@/src/Icons/ButtonArrowFront';
import { PieChart } from 'react-native-gifted-charts';
import { navigates } from '@/RootNavigation';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setScanneds } from '@/src/Store/access.store';
import { RootState } from '@/src/Store';
import { Modals } from '@/src/components/Modal';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import Cross from '@/src/Icons/Cross';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import  AttendanceService  from '@/src/Services/Attendance.service'
import Exclamation from '@/src/Icons/Exclamation';
import { Lines } from '@/src/Icons/Line';

import { resetFacial, setFacial } from '@/src/Store/facial.store';

const Portrait = () => {
    const dispatch = useAppDispatch();
    const data = useAppSelector((state: RootState) => state.userSlice);
    const facialData = useAppSelector((state: RootState) => state.facialSlice);




    const [stateManagement, setStateManagement] = useState([
        { appear: false },
        { appear: false },
        { appear: false },
        { appear: false },
    ]);


    const openCloseModal = (id: number) => {
        setStateManagement(prevState =>
            prevState.map((item, index) =>
                index === id ? { ...item, appear: !item.appear } : item
            )
        );
    };

    const pieData = [
        { value: 8, color: '#B132A9', text: '8' },
        { value: 1, color: '#5CFE0B', text: '1' },
        { value: 1, color: '#7B3153', text: '1' },
        { value: 4, color: '#D49433', text: '4' },
    ];

    const [leyend, setLeyend] = useState([
        { color: '#B132A9', name: '  Vacaciones' },
        { color: '#D49433', name: '  Asistencias' },
        { color: '#7B3153', name: '  Retardos' },
        { color: '#5CFE0B', name: '  Descansos' },
    ]);


    const error = useCallback(() => {
        if (facialData.error === 0) {
            openCloseModal(2);
        } else if (facialData.error === 1) {
            openCloseModal(1);
        }
    }, [facialData.error, openCloseModal])
    
    const getData = async () => {
        const data = (await AttendanceService.getTodayAssistance()).data
        console.log(data)
    }
    
    useEffect(() => {
        error()
        getData()
    }, [facialData.error, openCloseModal])


    return (
        <SecondaryLayout text='INICIO'>
            <View style={tw`flex w-full items-center justify-around`}>
                <View style={tw`flex w-full items-center justify-around pt-4`}>
                    <View style={tw`flex-grow-1 w-[346px] h-[160px] bg-white rounded-lg items-center justify-around pt-2 shadow-lg`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[130px] bottom-8`, { zIndex: 15 }]}
                            source={{ uri: `https://${data.photo}` }}
                        />
                        <View style={tw`flex w-full items-center justify-around mb-4`}>
                            <Text style={tw`text-[${colorpallet.primary}] font-semibold text-lg`}>
                                Bienvenido {'\n'} {data.fullname}
                            </Text>
                        </View>
                    </View>
                    <View style={tw`flex w-[346px] flex-row items-center justify-around h-[60px] bg-[${colorpallet.textprimary}] rounded-lg mt-4 shadow-md`}>
                        <Text style={tw`text-base font-semibold text-white`}>REGISTRAR ASISTENCIA</Text>
                        <TouchableOpacity onPress={() => openCloseModal(0)}>
                            <ArrowFront color='#5A646E' />
                        </TouchableOpacity>
                    </View>
                    <View style={tw`flex w-[346px] items-center justify-between max-h-[490px] bg-[${colorpallet.graphcolor}] rounded-lg mt-4 pb-4 shadow-md`}>
                        <PieChart
                            donut
                            showText
                            textColor="white"
                            radius={110}
                            textSize={20}
                            focusOnPress
                            showValuesAsLabels
                            textBackgroundRadius={15}
                            data={pieData}
                        />
                        <View style={tw`flex w-full flex-row ml-2 items-center justify-between`}>
                            <View style={tw`flex items-start justify-around w-[290px] mx-2`}>
                                {leyend.map((s, index) => (
                                    <View key={index} style={tw`flex flex-row items-center justify-around`}>
                                        <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `right-1` : ``}`}>
                                            <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                            <Text style={tw`text-white font-semibold`}>{s.name}</Text>
                                        </View>
                                        <View style={tw`flex flex-row mx-2`}>
                                            <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                            <Text style={tw`text-white font-semibold`}>{s.name}</Text>
                                        </View>
                                        <View style={tw`flex flex-row mx-2 ${index.toString() === '2' ? `pl-1` : ``}`}>
                                            <View style={[tw`w-[12px] h-[9px] bg-[${s.color}]`, { marginTop: 4 }]} />
                                            <Text style={tw`text-white font-semibold`}>{s.name}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                            <TouchableOpacity style={tw`flex items-end justify-between mt-8 mr-4 pt-4`} onPress={() => navigates('Incidenciass')}>
                                <ArrowFront background={colorpallet.textprimary} color={colorpallet.graphcolor} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>

            {/* Modal para seleccionar si es facial o QR */}
            <Modals width='390' heigt='262' stateappear={stateManagement[0].appear}>
                <View style={tw`flex-1 justify-between`}>
                    <View style={tw`flex w-full items-center flex-row justify-between`}>
                        <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(0)}>
                            <ArrowLeft color='black' />
                        </TouchableOpacity>
                        <View style={tw`flex items-start justify-start`}>
                            <Text style={tw`font-bold uppercase`}>Registro de incidencia</Text>
                        </View>
                        <TouchableOpacity style={tw`flex items-center justify-end`} onPress={() => openCloseModal(0)}>
                            <Cross color="black" />
                        </TouchableOpacity>
                    </View>
                    <View style={tw`flex w-[350px] items-center justify-between`}>
                        <Text style={tw`font-semibold text-lg`}>Selecciona el método de registro para la incidencia</Text>
                    </View>
                    <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                        <Buttons
                            color={colorpallet.textprimary}
                            type='button'
                            text='Facial'
                            style={tw`w-[350px]`}
                            onPress={() => {
                                dispatch(setScanneds({ active: true }));
                                openCloseModal(0);

                                navigates('code', { start: "Facial", read: true });

                            }}
                        />
                        <Buttons
                            color={colorpallet.blue}
                            type='button'
                            text='CÓDIGO QR'
                            style={tw`w-[350px] pt-2`}
                            onPress={() => {
                                dispatch(setScanneds({ scanned: true }));
                                openCloseModal(0);
                                navigates('code', { start: false });
                            }}
                        />
                    </View>
                </View>
            </Modals>

            {/* Modal para seleccionar si es un user desconocido */}
            <Modals width='335' heigt='252' stateappear={stateManagement[1].appear}>
                <View style={tw`flex-1 items-center justify-between px-8`}>
                    <View style={tw`flex items-center justify-between`}>
                        <Exclamation color='#FF5959' />
                        <View style={tw`flex w-[285px] items-center justify-around pt-2`}>
                            <Text style={tw`text-center font-bold text-lg`}>¡Empleado no reconocido!</Text>
                            <Text style={tw`text-center pt-2`}>No hemos encontrado a ningún empleado que coincida con el rostro ingresado, favor de reintentar</Text>
                        </View>
                    </View>
                    <View style={tw`flex w-full flex-row items-center justify-around bottom-4`}>
                        <Buttons
                            color={colorpallet.blue}
                            type='modal'
                            text='Reintentar'
                            style={tw`w-[150px]`}
                            onPress={() => {
                                dispatch(setScanneds({ active: true }));
                                openCloseModal(1)
                                dispatch(resetFacial())
                                navigates('code', { start: "Facial", read: true });
                            }}
                        />
                        <Buttons
                            color={colorpallet.gray}
                            type='modal'
                            text='Cancelar'
                            style={tw`w-[150px]`}
                            onPress={() => {
                                dispatch(setScanneds({ active: false }));
                                openCloseModal(1)
                                dispatch(resetFacial())
                            }}
                        />
                    </View>
                </View>
            </Modals>


            {/* Modal para confirmar el empleado  */}


            <Modals width='390' heigt='419' margin='400' stateappear={stateManagement[2].appear}>
                <View style={tw`flex-1 justify-between`}>
                    <View style={tw`flex w-full  items-center flex-row justify-between`}>
                        <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(2)}>
                            <ArrowLeft color='black' />
                        </TouchableOpacity>
                        <View style={tw`flex items-start justify-start`}>
                            <Text style={tw`font-bold uppercase `}>CONFIRMACIÓN DE EMPLEADO</Text>
                        </View>
                        <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(2)}>
                            <Cross color="black" />
                        </TouchableOpacity>
                    </View>
                    <View style={tw`flex w-[350px] items-center justify-between`}>
                        <Avatar
                            size={20}
                            rounded
                            containerStyle={[tw`w-[114px] h-[114px] pb-4 `, { zIndex: 15 }]}
                            source={require('@/assets/img/profilePicture.png')}
                        />
                        <View style={tw`flex flex-row items-center justify-around `}>
                            <Text style={tw`font-bold text-lg uppercase mx-1 `}>padilla solís</Text>
                            <Text style={tw`font-semibold text-sm uppercase pt-1 `}>luis ernesto</Text>
                        </View>
                        <Lines color='#B9B9B9' />
                        <View style={tw`flex w-[285px] items-center justify-around pt-2`}>
                            <Text style={tw`text-center font-bold text-md`}>
                                ¿Es usted el siguiente empleado? De ser así, presione el botón continuar.
                            </Text>
                        </View>
                    </View>
                    <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                        <Buttons
                            color={colorpallet.red}
                            type='button'
                            text='Confirmar'
                            style={tw`w-[350px] mb-2`} // Add margin-bottom to create space below
                        // onPress={readFacial}
                        />
                        <Buttons
                            color={colorpallet.blue}
                            type='button'
                            text='Reintentar'
                            style={tw`w-[350px] mb-2`} // Add margin-bottom to create space below
                        // onPress={readFacial}
                        />
                        <Buttons
                            color={colorpallet.gray}
                            type='button'
                            text='Cancelar'
                            style={tw`w-[350px]`} // No margin-bottom needed here
                        // onPress={readFacial}
                        />
                    </View>
                </View>
            </Modals>
        </SecondaryLayout>
    );
};

export default Portrait;

const styles = StyleSheet.create({});
