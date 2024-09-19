import { Dimensions, StyleSheet, Text, TouchableOpacity, View, Animated, Modal, SafeAreaView, ScrollView } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import SecondaryLayout from '@/src/layouts/SecondaryLayout';
import { tw } from '@/lib';
import Pipe from '@/src/Icons/Pipe';
import ArrowDown from '@/src/Icons/ArrowDown';
import { CustomButton as Buttons } from '@/src/components/Common/Button';
import { colorpallet } from '@/src/color/color';
import { Modals } from '@/src/components/Modal';
import ArrowLeft from '@/src/Icons/ArrowLeft';
import RedCross from '@/src/Icons/RedCross';
import Cross from '@/src/Icons/Cross';
import { InfinityScroll } from '@/src/components/InfinityScroll';
import { Data, DataGRaph, DataModel, PayloadIncidencias } from '@/src/interfaces/IncidenciasInterface';
import { navigates } from '@/RootNavigation';
import { Avatar } from 'react-native-elements';
import GreenButton from '@/src/Icons/GreenButton';
import IncidenciasService from '@/src/Services/Incidencias.service'
import Ray from '@/src/Icons/ray';
import { useAppDispatch, useAppSelector } from '@/src/Store/hooks';
import { setIncidencia } from '@/src/Store/Incidencia.store';
import { RootState } from '@/src/Store';
import { useFieldControl } from '@/lib/Forms';
import CircleYellow from '@/src/Icons/CircleYellow';
import CircleGray from '@/src/Icons/CircleGray';
import Circlegray from '@/src/Icons/CircleGray';
import TokenService from '@/src/Services/token.service'
import { DataIncidencias, DaysWeek, IncidentsDepartament, LogTypes } from '@/src/interfaces/IncidentsDepartament';
import { setIncidenciaData } from '@/src/Store/IncidenciaData.store';


const IncidenciasPrincipal = () => {
    // Estado para controlar la visibilidad del modal

    const [secondAligment, setSecondAligment] = useState<boolean>(false)
    const [graphData, setGraphData] = useState<DataGRaph>()
    const [state, setState] = useState<number>(0)
    const [dataIncidencias, setdataIncidencias] = useState<DataIncidencias[]>()
    const dispatch = useAppDispatch()
    const data = useAppSelector((state: RootState) => state.IncidenciasSlice);

    const dataModal = {
        week: useFieldControl<DataModel>({}, []),
        profitcenter: useFieldControl<DataModel>({}, []),
        period: useFieldControl<DataModel>({}, [])
    }

    const [stateManagement, setStateManagement] = useState([
        {
            appear: false
        },
        {
            appear: false

        },
        {
            appear: false
        },
        {
            appear: false
        }
    ])

    const [dataManagement, setDataManagemente] = useState<Data[]>([{
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }
        ]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        }]
    }, {
        dataName: {
            name: 'Dennis Leon',
            gerencia: 'Gerencia',
            subgerencia: 'General',
        },
        persondata: [{
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: <Ray color='gray' />
                },
                {
                    dia: 'D',
                    insidencia: <Ray color='gray' />
                }
            ]
        },
        {
            namePerson: 'José Antonio Pérez Ruíz',
            picture: '',
            insidencias: [
                {
                    dia: 'L',
                    insidencia: 'A'
                },
                {
                    dia: 'M',
                    insidencia: 'A'
                },
                {
                    dia: 'X',
                    insidencia: 'D'
                },
                {
                    dia: 'J',
                    insidencia: 'A'
                },
                {
                    dia: 'V',
                    insidencia: 'F'
                },
                {
                    dia: 'S',
                    insidencia: '-'
                },
                {
                    dia: 'D',
                    insidencia: '-'
                }
            ]
        }]
    }])

    // Función para abrir el modal


    const openCloseModal = (id: number) => {
        setStateManagement(prevState =>
            prevState.map((item, index) =>
                index === id ? { ...item, appear: !item.appear } : item
            )
        );
    };


    const SecondPage = async () => {

        const payloadRequest: PayloadIncidencias = {
            company_process_model_id: dataModal.week.value['id'] as number,
            payment_period_id: dataModal.period.value['id'] as number,
            profit_center_id: dataModal.profitcenter.value['id'] as number
        }
        setState(1)
        const request = (await IncidenciasService.IncidentsGet(payloadRequest)).data.data
        dispatch(setIncidenciaData({ dataIncidencias: [{ ...request }] }))
        setState(0)
        navigates('IncidenciasScroll')


        // console.log(request.sub_department_crews.map(s=>s.employees))


    }


    const getData = useCallback(async () => {
        const data = (await IncidenciasService.Incidents()).data.data
        setGraphData(data)

    }, [])



    useEffect(() => {
        getData()

    }, [getData])

    // Función para cerrar el modal


    const renderItem = ({ item }: { item: DataIncidencias }) => {


        return (

            <View style={tw`flex-grow-1 w-full items-center justify-between `}>


                {item.sub_department_crews.map((s, t: number) => {

                    return (

                        <><View key={t} style={tw`flex items-center flex-row justify-start px-4  w-[390px] h-[55px] bg-[${colorpallet.textprimary}] flex-wrap`}>
                            <Text style={tw`font-semibold uppercase text-white text-lg`}>{s.sub_department_crew_name} </Text>

                        </View>
                            {s.employees.length > 0 ? s.employees.map((employee: any, s: number) => {
                                return (
                                    <TouchableOpacity style={tw`flex  w-[368px] h-[100px] mx-4  bg-white rounded-lg items-center justify-around  mt-4 mb-2 shadow-lg`}

                                    >
                                        <View style={tw`flex flex-row w-full  items-center justify-between`}>
                                            <View style={tw`flex   items-center flex-row justify-around px-4`} key={t}>
                                                <Avatar
                                                    size={10}
                                                    rounded
                                                    containerStyle={[tw`w-[60px] h-[60px] mx-4 `, { zIndex: 15 }]}
                                                    source={require('@/assets/img/profilePicture.png')}

                                                />


                                            </View>

                                            <View style={tw`flex items-start justify-around `}>
                                                <View style={tw`flex w-[240px]`}>
                                                    <Text style={tw` text-[${colorpallet.primary}] font-semibold text-lg uppercase `}>{employee.employee_name}</Text>
                                                </View>

                                                <View style={tw`flex flex-row items-center justify-between gap-4`}>
                                                    {item.days_short.map((day: any, count: number) => {
                                                        const dayweek = DaysWeek[day as keyof typeof DaysWeek];

                                                        return (
                                                            <View style={tw`flex`} key={count} >
                                                                <Text style={tw` text-[${colorpallet.gray}] font-semibold  uppercase`}>{dayweek as string}</Text>
                                                            </View>
                                                        )
                                                    })}



                                                </View>
                                                <View style={tw`flex w-[250px] flex-row items-center justify-around`}>
                                                    {employee.schedule_days.flatMap((s: any, t: number) => {
                                                        const logValue = LogTypes[s.q as keyof typeof LogTypes];
                                                        let color = (logValue === LogTypes.q_ab) ? '#B9B9B9' :
                                                            (logValue === LogTypes.q_d) ? '#00ACAC' :
                                                                (logValue === LogTypes.q_fl) ? '#FF5B57' :
                                                                    '#00ACAC'; // Color predeterminado si no coincide

                                                        return (
                                                            <TouchableOpacity key={t}
                                                                style={tw`flex items-center  w-[24px] h-[24px] rounded-full bg-[${color}] border-1  pr-[2px] right-2 `}
                                                                onPress={() => openCloseModal(3)}>
                                                                <Text style={tw`text-white`}> {logValue}</Text>



                                                            </TouchableOpacity>

                                                        )
                                                    })}





                                                </View>



                                            </View>

                                        </View>

                                    </TouchableOpacity>
                                )
                            }) :

                                <TouchableOpacity style={tw`flex  w-[368px] h-[100px] mx-4  bg-white rounded-lg items-center justify-around  mt-4 mb-2 shadow-lg`}>

                                    <View>
                                        <Avatar
                                            size={20}
                                            rounded
                                            containerStyle={[tw`flex w-[100px] h-[80px] left-4 `, { zIndex: 15 }]}
                                            source={require('@/assets/img/employeeno.jpg')}

                                        />

                                        <Text style={tw`font-bold text-md  `}>No existen empleados</Text>

                                    </View>


                                </TouchableOpacity>}

                        </>
                    )



                })}




            </View>

        );
    };


    return (
        <SecondaryLayout text='Incidencias' inputText>
            <View style={tw`flex-1 items-center justify-start`}>
                {state === 0 ? <View style={tw`flex w-full items-center justify-around`}>
                    <TouchableOpacity
                        style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-4`}
                        onPress={() => openCloseModal(0)}
                    >
                        <View style={tw`flex items-start justify-start px-4`}>
                            <Pipe color="#B9B9B9" />
                        </View>
                        <View style={tw`flex ${data.incidencia_week?.name ? `min-w-[180px]` : `w-[250px]`}`}>
                            <Text style={tw`text-lg text-[#585858]`}>Proceso</Text>
                        </View>

                        <View style={tw`flex items-center justify-end  `}>
                            <Text style={tw`font-normal text-[#585858] ${data.incidencia_week?.name === 'Quincenal' ? `px-[-2]` : `px-1`}`}> {data.incidencia_week?.name}</Text>

                        </View>
                        <View style={tw`flex items-center justify-end pt-2 px-4`}>


                            <ArrowDown />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity

                        style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-2`}
                        onPress={() => openCloseModal(1)}
                    >
                        <View style={tw`flex items-start justify-start px-4`}>
                            <Pipe color="#B9B9B9" />
                        </View>
                        <View style={tw`flex-grow-1 ${data.incidencia_ccosto?.name ? `w-[140px]` : `w-[160px]`}`}>
                            <Text style={tw`text-lg text-[#585858]`}>Centro de costos</Text>
                        </View>
                        <View style={tw`flex w-[130px] items-center justify-end  px-6   `}>
                            <Text style={tw`text-sm text-[#585858] lowercase`}> {data.incidencia_ccosto?.name}</Text>

                        </View>
                        <View style={tw`flex items-center justify-end pt-2 right-3 `}>

                            <ArrowDown />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={tw`flex flex-row w-[346px] h-[41px] items-center justify-start bg-white rounded-lg mt-2`}
                        onPress={() => openCloseModal(2)}
                    >
                        <View style={tw`flex items-start justify-start px-4`}>
                            <Pipe color="#B9B9B9" />
                        </View>
                        <View style={tw`flex-grow-1 ${data.incidencia_date?.name ? `w-[90px]` : `w-[250px]`}`}>
                            <Text style={tw`text-lg text-[#585858]`}>Periodo</Text>
                        </View>
                        <View style={tw`flex items-center justify-end   `}>
                            <Text style={tw`text-sm text-[#585858]`}> {data.incidencia_date?.name}</Text>
                        </View>

                        <View style={tw`flex items-center justify-end pt-2 px-4`}>

                            <ArrowDown />
                        </View>
                    </TouchableOpacity>

                    <Buttons
                        color={colorpallet.green}
                        onPress={SecondPage}
                        type='button'
                        text='Consultar'
                        style={tw`w-[350px] pt-4`}
                    />

                    {/* Modal Component */}
                    <Modals width='390' heigt='262' stateappear={stateManagement[0].appear}  >
                        <View style={tw`flex-1 justify-between`}>
                            <View style={tw`flex w-full  items-center flex-row justify-between`}>
                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>

                                    <ArrowLeft color='black' />
                                </TouchableOpacity>

                                <View style={tw`flex items-start justify-start`}>
                                    <Text style={tw`font-bold uppercase `}>Seleccionar proceso</Text>
                                </View>
                                <View style={tw`flex w-[100px]`}></View>







                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(0)}>
                                    <Cross color="black" />

                                </TouchableOpacity>

                            </View>

                            <View style={tw`flex w-[360px] items-center justify-center `}>
                                {graphData?.company_process_model.map((s, t) => {
                                    return (
                                        <View key={t} style={tw`flex flex-row w-full items-center justify-between`}>
                                            <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`} onPress={() =>
                                                dataModal.week.handleInputValue({
                                                    id: s.id,
                                                    name: s.process_name
                                                })}>
                                                <View style={tw`flex flex-row w-full items-center justify-between`}>
                                                    {dataModal.week.value.name === s.process_name ?
                                                        <><Text style={tw`font-bold`}>{s.process_name}</Text><View style={tw`flex  items-center justify-end`}>

                                                            <CircleYellow />

                                                        </View></> :
                                                        <><Text style={tw`font-normal`}>{s.process_name}</Text><View style={tw`flex items-center justify-end`}>
                                                            <Circlegray />

                                                        </View></>
                                                    }

                                                </View>


                                            </TouchableOpacity>
                                        </View>

                                    )
                                })}
                            </View>

                            <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                                <Buttons
                                    color={colorpallet.green}
                                    type='button'
                                    text='Aplicar'
                                    style={tw`w-[350px] `}
                                    onPress={() => {
                                        dispatch(
                                            setIncidencia({
                                                incidencia_week: {
                                                    id: dataModal.week.value['id'],
                                                    name: dataModal.week.value['name']
                                                }
                                            }))

                                        openCloseModal(0)
                                    }}
                                />

                            </View>

                        </View>

                    </Modals>

                    <Modals width='390' heigt='488' margin='350' stateappear={stateManagement[1].appear}  >
                        <View style={tw`flex-1 justify-between`}>
                            <View style={tw`flex w-full  items-center flex-row justify-between`}>
                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(1)}>

                                    <ArrowLeft color='black' />
                                </TouchableOpacity>

                                <View style={tw`flex items-start justify-start`}>
                                    <Text style={tw`font-bold uppercase `}>seleccionar centro de costos</Text>
                                </View>



                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(1)}>
                                    <Cross color="black" />

                                </TouchableOpacity>

                            </View>


                            <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw` w-full flex-grow bg-white`}>
                                {graphData?.profit_centers.map((s, t) => {
                                    return (
                                        <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`} onPress={() => {
                                            dataModal.profitcenter.handleInputValue({
                                                id: s.id,
                                                name: s.name
                                            })
                                        }}>
                                            <View style={tw`flex flex-row w-full items-center justify-between`}>
                                                {dataModal.profitcenter.value.name === s.name ?
                                                    <><Text style={tw`font-bold`}>{s.name}</Text><View style={tw`flex  items-center justify-end`}>

                                                        <CircleYellow />

                                                    </View></> :
                                                    <><Text style={tw`font-normal`}>{s.name}</Text><View style={tw`flex items-center justify-end`}>
                                                        <Circlegray />

                                                    </View></>
                                                }

                                            </View>


                                        </TouchableOpacity>


                                    )
                                })}
                            </ScrollView>

                            <View style={tw`flex w-full items-center justify-around px-2 bottom-8`}>
                                <Buttons
                                    color={colorpallet.green}
                                    type='button'
                                    text='Aplicar'
                                    style={tw`w-[350px] `}
                                    onPress={() => {
                                        dispatch(setIncidencia({
                                            incidencia_ccosto: {
                                                id: dataModal.profitcenter.value['id'],
                                                name: dataModal.profitcenter.value['name']
                                            }

                                        }))
                                        openCloseModal(1)
                                    }}
                                />

                            </View>

                        </View>

                    </Modals>


                    <Modals width='390' heigt='262' stateappear={stateManagement[2].appear}  >
                        <View style={tw`flex-1 justify-between`}>
                            <View style={tw`flex w-full  items-center flex-row justify-between`}>
                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(2)}>

                                    <ArrowLeft color='black' />
                                </TouchableOpacity>

                                <View style={tw`flex items-start justify-start`}>
                                    <Text style={tw`font-bold uppercase `}>Seleccionar periodo</Text>
                                </View>



                                <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(2)}>
                                    <Cross color="black" />

                                </TouchableOpacity>

                            </View>

                            <ScrollView showsVerticalScrollIndicator contentContainerStyle={tw`w-full flex-grow bg-white items-center justify-center`}>
                                {graphData?.dates && graphData.dates.length > 0 && graphData.dates[0] ? (
                                    graphData.dates[0].map((s, t) => (
                                        <TouchableOpacity key={t} style={tw`flex w-full flex-row py-2 px-4`} onPress={() => {

                                            dataModal.period.handleInputValue({
                                                id: s.id,
                                                name: `${s.initial_date} - ${s.final_date}`
                                            })

                                        }}>
                                            <View style={tw`flex flex-row w-full items-center justify-between`}>
                                                {dataModal.period.value.name === `${s.initial_date} - ${s.final_date}` ?
                                                    <><Text style={tw`font-bold`}>{`${s.initial_date} - ${s.final_date}`}</Text>
                                                        <View style={tw`flex  items-center justify-end`}>

                                                            <CircleYellow />

                                                        </View></> :
                                                    <>
                                                        <Text style={tw`font-normal`}>{`${s.initial_date} - ${s.final_date}`}</Text>
                                                        <View style={tw`flex items-center justify-end`}>
                                                            <Circlegray />

                                                        </View></>
                                                }

                                            </View>


                                        </TouchableOpacity>
                                    ))
                                ) : (
                                    <Text style={tw`text-center py-4`}>No data available</Text>
                                )}
                            </ScrollView>

                            <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                                <Buttons
                                    color={colorpallet.green}

                                    type='button'
                                    text='Aplicar'
                                    style={tw`w-[350px] `}

                                    onPress={() => {
                                        dispatch(
                                            setIncidencia({
                                                incidencia_date: {
                                                    id: dataModal.period.value['id'],
                                                    name: dataModal.period.value['name']
                                                }
                                            }))

                                        openCloseModal(2)
                                    }}
                                />

                            </View>

                        </View>

                    </Modals>


                </View> : state === 1 ? (
                    <View style={tw`flex-1 items-center justify-center`}>
                        <Avatar
                            size={150}
                            rounded
                            containerStyle={[tw`w-[150px] h-[150px] mx-4 `, { zIndex: 15 }]}
                            source={require('@/assets/img/clockgestorum.gif')}

                        />
                    </View>

                ) : state === 2 &&


                (<View style={tw`flex w-full items-center justify-around`}>
                    <InfinityScroll
                        data={dataIncidencias as DataIncidencias[]}
                        Component={renderItem} />
                </View>)
                }

            </View>
            <Modals width='390' heigt='450' margin='400' stateappear={stateManagement[3].appear}  >
                <View style={tw`flex-1 justify-between`}>
                    <View style={tw`flex w-full  items-center flex-row justify-between`}>
                        <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(3)}>

                            <ArrowLeft color='black' />
                        </TouchableOpacity>

                        <View style={tw`flex items-start justify-start`}>
                            <Text style={tw`font-bold uppercase `}>Seleccionar incidencia</Text>
                        </View>



                        <TouchableOpacity style={tw`flex items-center justify-end `} onPress={() => openCloseModal(3)}>
                            <Cross color="black" />

                        </TouchableOpacity>

                    </View>

                    <View style={tw`flex my-2`}>
                        <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                            <Buttons
                                color={colorpallet.green}
                                type='button'
                                text='Aplicar'
                                style={[tw`w-[350px]`, { marginBottom: 10 }]} // Añade margen inferior aquí
                            />
                        </View>
                        <View style={tw`flex w-full items-center justify-around px-2 bottom-4`}>
                            <Buttons
                                color={colorpallet.red}
                                type='button'
                                text='Limpiar'
                                style={tw`w-[350px]`}
                            />
                        </View>
                    </View>





                </View>

            </Modals>



        </SecondaryLayout>
    );
};

export default IncidenciasPrincipal;